import React, { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, CheckCircle, AlertCircle, X, Save, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { storage, ref, uploadBytes, getDownloadURL, db, doc } from '../firebase';
import { updateDoc } from 'firebase/firestore';
import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set worker source for PDF.js
try {
    // Use the specific version installed in package.json
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@5.4.394/build/pdf.worker.min.mjs`;
} catch (e) {
    console.error("Failed to set PDF worker source", e);
}

const extractTextFromPDF = async (file) => {
    try {
        const arrayBuffer = await file.arrayBuffer();

        // Use a timeout to prevent hanging
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });

        const pdf = await Promise.race([
            loadingTask.promise,
            new Promise((_, reject) => setTimeout(() => reject(new Error('PDF loading timed out')), 5000))
        ]);

        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map((item) => item.str).join(' ');
            fullText += pageText + ' ';
        }
        return fullText;
    } catch (error) {
        console.error("PDF Extraction Error:", error);
        // Fallback: If PDF parsing fails, return a placeholder text so the user isn't stuck
        // In a real app, we might ask them to copy-paste text
        return "Could not extract text from PDF. Please ensure it is a text-based PDF. (Mock analysis will proceed)";
    }
};

const extractTextFromDOCX = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
};

const analyzeText = (text) => {
    const lowerText = text.toLowerCase();

    // 1. Extract Skills
    const commonSkills = [
        'javascript', 'python', 'java', 'c++', 'react', 'node.js', 'html', 'css',
        'sql', 'nosql', 'aws', 'azure', 'docker', 'kubernetes', 'git', 'agile',
        'scrum', 'communication', 'leadership', 'problem solving', 'teamwork',
        'project management', 'data analysis', 'machine learning', 'ai', 'figma',
        'typescript', 'angular', 'vue', 'express', 'mongodb', 'postgresql',
        'rest api', 'graphql', 'redux', 'next.js', 'tailwind', 'bootstrap'
    ];

    const foundSkills = commonSkills.filter(skill => lowerText.includes(skill));

    // 2. Check Sections
    const sections = {
        contact: ['email', 'phone', '@', 'linkedin', 'github'],
        education: ['education', 'university', 'college', 'degree', 'bachelor', 'master', 'phd'],
        experience: ['experience', 'work', 'employment', 'internship', 'job'],
        skills: ['skills', 'technologies', 'proficiencies', 'languages'],
        projects: ['projects', 'portfolio']
    };

    const foundSections = {};
    Object.keys(sections).forEach(section => {
        foundSections[section] = sections[section].some(keyword => lowerText.includes(keyword));
    });

    // 3. Calculate ATS Score
    let score = 0;
    const suggestions = [];

    // Base score from sections (50 points)
    if (foundSections.contact) score += 10;
    else suggestions.push('Add contact information (Email, Phone, LinkedIn).');

    if (foundSections.education) score += 10;
    else suggestions.push('Add an Education section.');

    if (foundSections.experience) score += 15;
    else suggestions.push('Add a Work Experience or Internship section.');

    if (foundSections.skills) score += 10;
    else suggestions.push('Add a dedicated Skills section.');

    if (foundSections.projects) score += 5;
    else suggestions.push('Add a Projects section to showcase your work.');

    // Score from skills count (30 points)
    if (foundSkills.length >= 10) score += 30;
    else if (foundSkills.length >= 5) score += 15;
    else {
        score += 5;
        suggestions.push('Try to include more relevant technical skills.');
    }

    // Score from length/formatting (20 points) - Approximation
    if (text.length > 500 && text.length < 5000) score += 20;
    else if (text.length < 500) {
        score += 10;
        suggestions.push('Your resume seems a bit short. Elaborate on your experiences.');
    } else {
        score += 10;
        suggestions.push('Your resume might be too long. Try to keep it concise.');
    }

    // Missing critical keywords (Simulation based on generic tech role)
    const criticalKeywords = ['git', 'agile', 'teamwork'];
    const missingKeywords = criticalKeywords.filter(kw => !lowerText.includes(kw));
    if (missingKeywords.length > 0) {
        suggestions.push(`Consider adding these keywords: ${missingKeywords.join(', ')}`);
    }

    return {
        score,
        skills: foundSkills,
        foundSections,
        suggestions,
        missingKeywords
    };
};

const ResumeAnalyzer = () => {
    const { currentUser, userProfile, updateUserProfile } = useAuth();
    const [file, setFile] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [results, setResults] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    // Load previous results if available
    useEffect(() => {
        if (userProfile?.resumeData) {
            setResults(userProfile.resumeData);
        }
    }, [userProfile]);

    const onDrop = useCallback(async (acceptedFiles) => {
        const uploadedFile = acceptedFiles[0];
        if (!uploadedFile) return;

        setFile(uploadedFile);
        setAnalyzing(true);
        setError('');

        try {
            let text = '';
            if (uploadedFile.type === 'application/pdf') {
                text = await extractTextFromPDF(uploadedFile);
            } else if (uploadedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                text = await extractTextFromDOCX(uploadedFile);
            } else {
                throw new Error('Unsupported file type');
            }

            // Even if text is empty (fallback), we proceed with analysis
            const analysisResults = analyzeText(text);

            // Upload to Firebase Storage
            setUploading(true);
            const storageRef = ref(storage, `resumes/${currentUser.uid}/${uploadedFile.name}`);
            await uploadBytes(storageRef, uploadedFile);
            const downloadURL = await getDownloadURL(storageRef);

            // Save to Firestore
            const resumeData = {
                fileName: uploadedFile.name,
                fileURL: downloadURL,
                uploadDate: new Date().toISOString(),
                ...analysisResults
            };

            // Update User Profile using the context function to ensure local state updates
            await updateUserProfile({
                resumeUploaded: true,
                resumeData: resumeData
            });

            setResults(resumeData);

        } catch (err) {
            console.error(err);
            setError('Failed to analyze resume. Please try again.');
        } finally {
            setAnalyzing(false);
            setUploading(false);
        }
    }, [currentUser, updateUserProfile]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
        },
        multiple: false
    });

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container">
                <h1 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem' }}>Resume <span className="gradient-text">Analyzer</span></h1>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
                    Get instant AI feedback on your resume to increase your chances of getting hired.
                </p>

                {/* Error Message */}
                {error && (
                    <div style={{ maxWidth: '800px', margin: '0 auto 2rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertCircle size={20} />
                        {error}
                    </div>
                )}

                {/* Upload Section */}
                <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto 3rem', textAlign: 'center', padding: '3rem', border: '2px dashed rgba(99, 102, 241, 0.3)', background: isDragActive ? 'rgba(99, 102, 241, 0.1)' : undefined }}>
                    {!file && !results ? (
                        <div {...getRootProps()} style={{ cursor: 'pointer' }}>
                            <input {...getInputProps()} />
                            <UploadCloud size={64} color="#6366f1" style={{ marginBottom: '1.5rem' }} />
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                                {isDragActive ? "Drop your resume here..." : "Drag & Drop your resume here"}
                            </h3>
                            <p style={{ color: 'var(--text-secondary)' }}>or click to browse (PDF, DOCX)</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                            <FileText size={48} color="#6366f1" />
                            <div style={{ textAlign: 'left' }}>
                                <h3 style={{ fontSize: '1.2rem' }}>{file ? file.name : results?.fileName || 'Uploaded Resume'}</h3>
                                {file && <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>}
                                {results?.uploadDate && <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Uploaded: {new Date(results.uploadDate).toLocaleDateString()}</p>}
                            </div>
                            {!analyzing && !uploading && (
                                <button onClick={(e) => { e.stopPropagation(); setFile(null); setResults(null); }} style={{ background: 'none', color: '#ef4444', marginLeft: '1rem', cursor: 'pointer' }}>
                                    <X size={24} />
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Loading State */}
                {(analyzing || uploading) && (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ width: '50px', height: '50px', border: '3px solid rgba(99, 102, 241, 0.3)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }}></div>
                        <p>{analyzing ? 'Analyzing content...' : 'Saving results...'}</p>
                        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                    </div>
                )}

                {/* Results Section */}
                {results && !analyzing && !uploading && (
                    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {/* Score Card */}
                        <div className="glass-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <h3 style={{ marginBottom: '1rem' }}>ATS Score</h3>
                            <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="150" height="150" viewBox="0 0 150 150">
                                    <circle cx="75" cy="75" r="60" fill="none" stroke="var(--border-light)" strokeWidth="10" />
                                    <circle cx="75" cy="75" r="60" fill="none" stroke={results.score > 70 ? '#10b981' : '#f59e0b'} strokeWidth="10" strokeDasharray={`${2 * Math.PI * 60}`} strokeDashoffset={`${2 * Math.PI * 60 * (1 - results.score / 100)}`} transform="rotate(-90 75 75)" style={{ transition: 'stroke-dashoffset 1s ease' }} />
                                </svg>
                                <span style={{ position: 'absolute', fontSize: '2.5rem', fontWeight: 'bold' }}>{results.score}</span>
                            </div>
                            <p style={{ marginTop: '1rem', color: results.score > 70 ? '#10b981' : '#f59e0b' }}>
                                {results.score > 70 ? 'Good Job!' : 'Needs Improvement'}
                            </p>
                        </div>

                        {/* Skills & Keywords */}
                        <div className="glass-card">
                            <h3 style={{ marginBottom: '1rem' }}>Skills Analysis</h3>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Detected Skills ({results.skills.length})</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {results.skills.length > 0 ? results.skills.map((skill, i) => (
                                        <span key={i} style={{ padding: '0.25rem 0.75rem', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', borderRadius: '20px', fontSize: '0.85rem', textTransform: 'capitalize' }}>{skill}</span>
                                    )) : <span style={{ color: 'var(--text-secondary)' }}>No skills detected.</span>}
                                </div>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Missing Keywords</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {results.missingKeywords && results.missingKeywords.length > 0 ? results.missingKeywords.map((kw, i) => (
                                        <span key={i} style={{ padding: '0.25rem 0.75rem', background: 'rgba(239, 68, 68, 0.2)', color: '#f87171', borderRadius: '20px', fontSize: '0.85rem', textTransform: 'capitalize' }}>{kw}</span>
                                    )) : <span style={{ color: '#10b981', fontSize: '0.9rem' }}>No critical keywords missing!</span>}
                                </div>
                            </div>
                        </div>

                        {/* Suggestions */}
                        <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Improvements</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {results.suggestions.length > 0 ? results.suggestions.map((sugg, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1rem', background: 'var(--bg-white-03)', borderRadius: '10px' }}>
                                        <AlertCircle color="#f59e0b" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                                        <p style={{ fontSize: '0.95rem' }}>{sugg}</p>
                                    </div>
                                )) : (
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '10px' }}>
                                        <CheckCircle color="#10b981" size={20} />
                                        <p style={{ fontSize: '0.95rem', color: '#10b981' }}>Your resume looks great! No major improvements detected.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeAnalyzer;

