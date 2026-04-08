import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, BookOpen, Star, Lock, ExternalLink, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { generateRoadmap } from '../services/roadmapService';
import { Link } from 'react-router-dom';

const CareerRoadmap = () => {
    const { userProfile } = useAuth();
    const [roadmapData, setRoadmapData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (userProfile) {
            // Simulate API delay for realistic feel
            setTimeout(() => {
                const data = generateRoadmap(userProfile);
                setRoadmapData(data);
                setLoading(false);
            }, 800);
        }
    }, [userProfile]);

    if (loading) {
        return (
            <div style={{ paddingTop: '100px', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '50px', height: '50px', border: '3px solid rgba(99, 102, 241, 0.3)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }}></div>
                    <p>Generating your personalized roadmap...</p>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    // Check if user has enough data for a personalized roadmap
    const hasData = userProfile?.psychometricTestCompleted || userProfile?.resumeUploaded;

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Your Career <span className="gradient-text">Roadmap</span></h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        {hasData
                            ? `A personalized step-by-step guide to becoming a ${roadmapData.targetCareer}.`
                            : 'Complete your profile to get a personalized learning path.'}
                    </p>
                </div>

                {!hasData && (
                    <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '3rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Start Your Journey</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                            To generate a personalized roadmap, we need to know your strengths and current skills.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/psychometric-test" className="btn btn-primary">
                                Take Psychometric Test
                            </Link>
                            <a href="https://opal.google/?flow=drive:/1U93eizD3xznYaj6yWUa0pqUYkBfCAB5r&shared&mode=app" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                                Upload Resume
                            </a>
                        </div>
                    </div>
                )}

                {hasData && roadmapData && (
                    <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                        {/* Vertical Line */}
                        <div style={{ position: 'absolute', left: '24px', top: '0', bottom: '0', width: '2px', background: 'var(--border-light)' }}></div>

                        {roadmapData.roadmap.map((step, index) => (
                            <div key={index} className="animate-fade-in" style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', position: 'relative', animationDelay: `${index * 0.1}s` }}>
                                {/* Icon */}
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: step.status === 'completed' ? '#10b981' : step.status === 'in-progress' ? '#6366f1' : 'var(--bg-secondary)',
                                    border: `2px solid ${step.status === 'locked' ? 'var(--border-light)' : 'transparent'}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    zIndex: 1,
                                    boxShadow: step.status === 'in-progress' ? '0 0 20px rgba(99, 102, 241, 0.5)' : 'none'
                                }}>
                                    {step.status === 'completed' ? <CheckCircle color="white" /> : step.status === 'in-progress' ? <Star color="white" fill="white" /> : <Lock size={18} color="#94a3b8" />}
                                </div>

                                {/* Content */}
                                <div className="glass-card" style={{ flex: 1, opacity: step.status === 'locked' ? 0.7 : 1, border: step.status === 'in-progress' ? '1px solid #6366f1' : '1px solid var(--border-light)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        <h3 style={{ fontSize: '1.25rem' }}>{step.title}</h3>
                                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', background: 'var(--bg-white-05)', padding: '0.2rem 0.6rem', borderRadius: '10px' }}>{step.duration}</span>
                                    </div>

                                    {/* Skills */}
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            {step.skills.map((skill, i) => {
                                                const isCompleted = step.completedSkills.includes(skill);
                                                return (
                                                    <span key={i} style={{
                                                        fontSize: '0.8rem',
                                                        padding: '0.2rem 0.6rem',
                                                        background: isCompleted ? 'rgba(16, 185, 129, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                                                        color: isCompleted ? '#10b981' : '#818cf8',
                                                        borderRadius: '15px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '0.3rem',
                                                        textTransform: 'capitalize'
                                                    }}>
                                                        {isCompleted && <CheckCircle size={12} />} {skill}
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Courses */}
                                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '10px' }}>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <BookOpen size={16} /> Recommended Courses:
                                        </p>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                            {step.courses.map((course, i) => (
                                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingBottom: i < step.courses.length - 1 ? '0.8rem' : 0, borderBottom: i < step.courses.length - 1 ? '1px solid var(--bg-white-05)' : 'none' }}>
                                                    <div>
                                                        <div style={{ fontSize: '0.95rem', fontWeight: '500' }}>{course.title}</div>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{course.provider} • ⭐ {course.rating}</div>
                                                    </div>
                                                    <a href={course.url} className="btn btn-primary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>
                                                        View <ExternalLink size={12} style={{ marginLeft: '4px' }} />
                                                    </a>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Final Goal */}
                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1, boxShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }}>
                                <Star color="white" fill="white" />
                            </div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>
                                {roadmapData.targetCareer}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CareerRoadmap;

