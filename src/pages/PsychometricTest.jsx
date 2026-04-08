import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PsychometricTest = () => {
    const navigate = useNavigate();
    const { updateUserProfile } = useAuth();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [saving, setSaving] = useState(false);

    const questions = [
        {
            id: 1,
            category: 'Analytical',
            question: 'How do you approach solving complex problems?',
            type: 'emoji',
            options: [
                { value: 1, emoji: '😰', label: 'I get overwhelmed' },
                { value: 2, emoji: '🤔', label: 'I need guidance' },
                { value: 3, emoji: '😊', label: 'I work through it' },
                { value: 4, emoji: '🚀', label: 'I love the challenge' },
            ]
        },
        {
            id: 2,
            category: 'Creative',
            question: 'Rate your comfort level with creative tasks',
            type: 'slider',
            min: 0,
            max: 100,
            labels: ['Not comfortable', 'Very comfortable']
        },
        {
            id: 3,
            category: 'Social',
            question: 'How do you feel about working in teams?',
            type: 'radio',
            options: [
                { value: 'prefer_solo', label: 'I prefer working alone', score: 1 },
                { value: 'neutral', label: 'I can work either way', score: 2 },
                { value: 'prefer_team', label: 'I thrive in team environments', score: 3 },
                { value: 'love_team', label: 'I love collaborating with others', score: 4 },
            ]
        },
        {
            id: 4,
            category: 'Emotional',
            question: 'How well do you handle stress and pressure?',
            type: 'emoji',
            options: [
                { value: 1, emoji: '😫', label: 'Very poorly' },
                { value: 2, emoji: '😟', label: 'With difficulty' },
                { value: 3, emoji: '😌', label: 'Reasonably well' },
                { value: 4, emoji: '💪', label: 'Excellently' },
            ]
        },
        {
            id: 5,
            category: 'Leadership',
            question: 'Rate your leadership abilities',
            type: 'slider',
            min: 0,
            max: 100,
            labels: ['Follower', 'Natural Leader']
        },
        {
            id: 6,
            category: 'Technical',
            question: 'How comfortable are you with technology?',
            type: 'radio',
            options: [
                { value: 'beginner', label: 'I struggle with tech', score: 1 },
                { value: 'basic', label: 'I know the basics', score: 2 },
                { value: 'intermediate', label: 'I\'m quite comfortable', score: 3 },
                { value: 'advanced', label: 'I\'m a tech enthusiast', score: 4 },
            ]
        }
    ];

    const progress = ((currentQuestion + 1) / questions.length) * 100;
    const question = questions[currentQuestion];

    const handleAnswer = (value) => {
        setAnswers({ ...answers, [String(question.id)]: value });
    };

    const calculateScores = () => {
        const scores = {
            Analytical: 0,
            Creative: 0,
            Social: 0,
            Emotional: 0,
            Leadership: 0,
            Technical: 0
        };

        questions.forEach((q) => {
            const answer = answers[String(q.id)];
            if (answer !== undefined) {
                if (q.type === 'emoji') {
                    scores[q.category] = answer * 25;
                } else if (q.type === 'slider') {
                    scores[q.category] = answer;
                } else if (q.type === 'radio') {
                    const option = q.options.find(opt => opt.value === answer);
                    scores[q.category] = (option?.score || 1) * 25;
                }
            }
        });

        return scores;
    };

    const determinePersonalityType = (scores) => {
        const traits = [];

        if (scores.Analytical > 60) traits.push('Analytical');
        if (scores.Creative > 60) traits.push('Creative');
        if (scores.Social > 60) traits.push('Social');
        if (scores.Leadership > 60) traits.push('Leader');

        if (traits.length === 0) return 'Explorer';
        return traits.join('-');
    };

    const generateCareerMatches = (scores) => {
        const careers = [
            { name: 'Data Scientist', requiredScores: { Analytical: 70, Technical: 70 } },
            { name: 'Software Engineer', requiredScores: { Technical: 75, Analytical: 65 } },
            { name: 'UX Designer', requiredScores: { Creative: 70, Social: 60 } },
            { name: 'Project Manager', requiredScores: { Leadership: 70, Social: 70 } },
            { name: 'Business Analyst', requiredScores: { Analytical: 65, Social: 60 } },
            { name: 'Marketing Manager', requiredScores: { Creative: 70, Social: 65 } },
            { name: 'AI Researcher', requiredScores: { Analytical: 80, Technical: 75 } },
            { name: 'Product Designer', requiredScores: { Creative: 75, Technical: 60 } },
        ];

        const matches = careers.map(career => {
            let matchScore = 0;
            let totalWeight = 0;

            Object.entries(career.requiredScores).forEach(([skill, required]) => {
                const userScore = scores[skill] || 0;
                const match = Math.min(100, (userScore / required) * 100);
                matchScore += match;
                totalWeight += 100;
            });

            return {
                career: career.name,
                match: Math.round(matchScore / (totalWeight / 100))
            };
        });

        return matches.sort((a, b) => b.match - a.match).slice(0, 5);
    };

    const handleNext = async () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setSaving(true);

            // Calculate results immediately
            const scores = calculateScores();
            const personalityType = determinePersonalityType(scores);
            const careerMatches = generateCareerMatches(scores);

            const resultData = {
                psychometricTestCompleted: true,
                psychometricResults: {
                    testDate: new Date().toISOString(),
                    answers: answers,
                    scores: scores,
                    personalityType: personalityType,
                    careerMatches: careerMatches
                }
            };

            try {
                // Save to Firestore and wait for completion
                await updateUserProfile(resultData);
                navigate('/dashboard');
            } catch (error) {
                console.error('Error saving test results:', error);
                alert('Failed to save results. Please try again.');
            } finally {
                setSaving(false);
            }
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const isAnswered = answers[question.id] !== undefined;

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', paddingBottom: '4rem', background: 'var(--bg-primary)' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <Brain size={32} color="#6366f1" />
                        <h1 style={{ fontSize: '2rem' }}>Psychometric <span className="gradient-text">Assessment</span></h1>
                    </div>
                    <p style={{ color: 'var(--text-secondary)' }}>Help us understand your personality and strengths</p>
                </div>

                <div style={{ marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <span>Question {currentQuestion + 1} of {questions.length}</span>
                        <span>{Math.round(progress)}% Complete</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: 'var(--border-light)', borderRadius: '10px', overflow: 'hidden' }}>
                        <div style={{ width: `${progress}%`, height: '100%', background: 'var(--gradient-main)', borderRadius: '10px', transition: 'width 0.3s ease' }}></div>
                    </div>
                </div>

                <div className="glass-card animate-fade-in" style={{ padding: '3rem', marginBottom: '2rem' }}>
                    <div style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: '#818cf8', fontWeight: '600' }}>
                        {question.category}
                    </div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '2.5rem', lineHeight: '1.4' }}>
                        {question.question}
                    </h2>

                    {question.type === 'emoji' && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                            {question.options.map((option) => (
                                <div
                                    key={option.value}
                                    onClick={() => handleAnswer(option.value)}
                                    style={{
                                        padding: '1.5rem',
                                        background: answers[question.id] === option.value ? 'rgba(99, 102, 241, 0.2)' : 'var(--bg-white-03)',
                                        border: `2px solid ${answers[question.id] === option.value ? '#6366f1' : 'var(--border-light)'}`,
                                        borderRadius: '15px',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        transform: answers[question.id] === option.value ? 'scale(1.05)' : 'scale(1)'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = answers[question.id] === option.value ? 'scale(1.05)' : 'scale(1)'}
                                >
                                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{option.emoji}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{option.label}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {question.type === 'slider' && (
                        <div>
                            <input
                                type="range"
                                min={question.min}
                                max={question.max}
                                value={answers[question.id] || 50}
                                onChange={(e) => handleAnswer(parseInt(e.target.value))}
                                style={{
                                    width: '100%',
                                    height: '8px',
                                    borderRadius: '5px',
                                    outline: 'none',
                                    background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${answers[question.id] || 50}%, var(--border-light) ${answers[question.id] || 50}%, var(--border-light) 100%)`,
                                    WebkitAppearance: 'none',
                                    cursor: 'pointer'
                                }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                <span>{question.labels[0]}</span>
                                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#6366f1' }}>{answers[question.id] || 50}</span>
                                <span>{question.labels[1]}</span>
                            </div>
                            <style>{`
                input[type="range"]::-webkit-slider-thumb {
                  -webkit-appearance: none;
                  appearance: none;
                  width: 24px;
                  height: 24px;
                  border-radius: 50%;
                  background: #6366f1;
                  cursor: pointer;
                  box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
                }
                input[type="range"]::-moz-range-thumb {
                  width: 24px;
                  height: 24px;
                  border-radius: 50%;
                  background: #6366f1;
                  cursor: pointer;
                  border: none;
                  box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
                }
              `}</style>
                        </div>
                    )}

                    {question.type === 'radio' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {question.options.map((option) => (
                                <label
                                    key={option.value}
                                    style={{
                                        padding: '1.25rem 1.5rem',
                                        background: answers[question.id] === option.value ? 'rgba(99, 102, 241, 0.2)' : 'var(--bg-white-03)',
                                        border: `2px solid ${answers[question.id] === option.value ? '#6366f1' : 'var(--border-light)'}`,
                                        borderRadius: '12px',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = answers[question.id] === option.value ? 'rgba(99, 102, 241, 0.2)' : 'var(--bg-white-03)'}
                                >
                                    <input
                                        type="radio"
                                        name={`question-${question.id}`}
                                        value={option.value}
                                        checked={answers[question.id] === option.value}
                                        onChange={() => handleAnswer(option.value)}
                                        style={{ accentColor: '#6366f1', width: '20px', height: '20px', cursor: 'pointer' }}
                                    />
                                    <span style={{ fontSize: '1.05rem' }}>{option.label}</span>
                                    {answers[question.id] === option.value && <CheckCircle size={20} color="#6366f1" style={{ marginLeft: 'auto' }} />}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                    <button
                        onClick={handlePrevious}
                        disabled={currentQuestion === 0}
                        className="btn btn-outline"
                        style={{ opacity: currentQuestion === 0 ? 0.5 : 1, cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer' }}
                    >
                        <ArrowLeft size={20} /> Previous
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={!isAnswered || saving}
                        className="btn btn-primary"
                        style={{ opacity: (!isAnswered || saving) ? 0.5 : 1, cursor: (!isAnswered || saving) ? 'not-allowed' : 'pointer' }}
                    >
                        {saving ? 'Saving...' : (currentQuestion === questions.length - 1 ? 'Complete' : 'Next')} <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PsychometricTest;

