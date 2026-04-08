import React from 'react';
import { Link } from 'react-router-dom';
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from 'recharts';
import { Activity, BookOpen, Briefcase, FileText, MessageSquare, Zap, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { currentUser, userProfile } = useAuth();

    // Use real psychometric test results if available
    const hasTestResults = userProfile?.psychometricTestCompleted && userProfile?.psychometricResults;

    const psychData = hasTestResults ? [
        { subject: 'Analytical', A: userProfile.psychometricResults?.scores?.Analytical || 0, fullMark: 100 },
        { subject: 'Creative', A: userProfile.psychometricResults?.scores?.Creative || 0, fullMark: 100 },
        { subject: 'Emotional', A: userProfile.psychometricResults?.scores?.Emotional || 0, fullMark: 100 },
        { subject: 'Social', A: userProfile.psychometricResults?.scores?.Social || 0, fullMark: 100 },
        { subject: 'Technical', A: userProfile.psychometricResults?.scores?.Technical || 0, fullMark: 100 },
        { subject: 'Leadership', A: userProfile.psychometricResults?.scores?.Leadership || 0, fullMark: 100 },
    ] : [
        { subject: 'Analytical', A: 0, fullMark: 100 },
        { subject: 'Creative', A: 0, fullMark: 100 },
        { subject: 'Emotional', A: 0, fullMark: 100 },
        { subject: 'Social', A: 0, fullMark: 100 },
        { subject: 'Technical', A: 0, fullMark: 100 },
        { subject: 'Leadership', A: 0, fullMark: 100 },
    ];

    const personalityType = hasTestResults ? userProfile.psychometricResults.personalityType : 'Not Tested';
    const careerMatches = hasTestResults ? userProfile.psychometricResults.careerMatches : [];



    // Calculate skill gaps based on lowest test results
    const lowestSkills = hasTestResults 
        ? Object.entries(userProfile.psychometricResults.scores || {})
            .sort((a, b) => a[1] - b[1])
            .slice(0, 3)
            .map(([name, score]) => ({ name, score }))
        : [];

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container">
                {/* Header Section */}
                <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                            Hello, <span className="gradient-text">{currentUser?.displayName || 'Student'}</span> 👋
                        </h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Here's your career navigation overview.</p>
                    </div>
                    <div className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                            {currentUser?.photoURL ? <img src={currentUser.photoURL} alt="Profile" style={{ width: '100%', height: '100%', borderRadius: '50%' }} /> : (currentUser?.displayName?.[0] || 'U')}
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem' }}>{currentUser?.displayName || 'User Name'}</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{userProfile?.userType === 'student' ? 'Student' : userProfile?.userType === 'graduate' ? 'Graduate' : 'Job Seeker'} Account</p>
                        </div>
                    </div>
                </div>

                {/* Test Prompt if not completed */}
                {!hasTestResults && (
                    <div className="glass-card" style={{ marginBottom: '2rem', padding: '1.5rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <AlertCircle size={32} color="#6366f1" />
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Complete Your Psychometric Assessment</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Take our AI-powered test to discover your strengths and get personalized career recommendations.</p>
                            </div>
                            <Link to="/psychometric-test" className="btn btn-primary">
                                Take Test Now
                            </Link>
                        </div>
                    </div>
                )}

                {/* Main Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                    {/* Psychometric Results */}
                    <div className="glass-card" style={{ gridColumn: 'span 2' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Activity color="#ec4899" /> Psychometric Profile
                        </h3>
                        {hasTestResults ? (
                            <div style={{ height: '300px', width: '100%' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={psychData}>
                                        <PolarGrid stroke="var(--border-light)" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8' }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                        <Radar name="You" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', opacity: 0.5 }}>
                                <Activity size={64} color="#6366f1" />
                                <p style={{ color: 'var(--text-secondary)' }}>Complete the psychometric test to see your profile</p>
                            </div>
                        )}
                    </div>

                    {/* Quick Stats / Suggestions */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), var(--glass-bg))' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Personality Type</h3>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#818cf8' }}>{personalityType}</p>
                            {hasTestResults ? (
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                    Based on your psychometric assessment results
                                </p>
                            ) : (
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                    Take the test to discover your personality type
                                </p>
                            )}
                        </div>

                        <div className="glass-card">
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Top Career Matches</h3>
                            {hasTestResults && careerMatches.length > 0 ? (
                                <ul style={{ listStyle: 'none' }}>
                                    {careerMatches.slice(0, 3).map((match, i) => (
                                        <li key={i} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--bg-white-05)', display: 'flex', justifyContent: 'space-between' }}>
                                            <span>{match.career}</span>
                                            <span style={{ color: match.match >= 80 ? '#10b981' : match.match >= 60 ? '#f59e0b' : '#94a3b8' }}>
                                                {match.match}% Match
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '2rem 0' }}>
                                    Complete the psychometric test to see your career matches
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Progress & Roadmap */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                    <div className="glass-card">
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Zap color="#f59e0b" /> Skill Gaps & Focus Areas
                        </h3>
                        {hasTestResults && lowestSkills.length > 0 ? (
                            lowestSkills.map((item, index) => (
                                <div key={index} style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span>Improve {item.name}</span>
                                        <span>{100 - item.score}% Gap</span>
                                    </div>
                                    <div style={{ width: '100%', height: '8px', background: 'var(--border-light)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ width: `${100 - item.score}%`, height: '100%', background: 'var(--gradient-main)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={{ padding: '2rem 0', textAlign: 'center', opacity: 0.7 }}>
                                <p style={{ color: 'var(--text-secondary)' }}>Complete psychometric assessment to reveal your skill gaps and focus areas.</p>
                            </div>
                        )}
                    </div>

                    {/* Shortcuts Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                        <Link to="/psychometric-test" className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem', transition: 'transform 0.3s', cursor: 'pointer', textDecoration: 'none', color: 'inherit', padding: '1.5rem' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <Activity size={32} color="#f59e0b" />
                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{hasTestResults ? 'Retake Test' : 'Take Test'}</span>
                        </Link>
                        <a href="https://opal.google/?flow=drive:/1U93eizD3xznYaj6yWUa0pqUYkBfCAB5r&shared&mode=app" target="_blank" rel="noopener noreferrer" className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem', transition: 'transform 0.3s', cursor: 'pointer', textDecoration: 'none', color: 'inherit', padding: '1.5rem' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <FileText size={32} color="#6366f1" />
                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Resume</span>
                        </a>
                        <a href="https://opal.google/app/1zJdjwbOSWNcdNkEDD8mupQlDddGgIcmV" target="_blank" rel="noopener noreferrer" className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem', transition: 'transform 0.3s', cursor: 'pointer', textDecoration: 'none', color: 'inherit', padding: '1.5rem' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <Briefcase size={32} color="#10b981" />
                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Career & Jobs</span>
                        </a>
                        <Link to="/ai-chatbot" className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem', transition: 'transform 0.3s', cursor: 'pointer', textDecoration: 'none', color: 'inherit', padding: '1.5rem' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <MessageSquare size={32} color="#8b5cf6" />
                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>AI Chat</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

