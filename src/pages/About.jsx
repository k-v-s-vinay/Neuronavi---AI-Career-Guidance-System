import React from 'react';
import { Brain, Target, Users, Zap, Award, Globe } from 'lucide-react';
import '../index.css';

const About = () => {
    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
            {/* Hero Section */}
            <section style={{
                padding: '6rem 0',
                position: 'relative',
                overflow: 'hidden',
                background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 70%)'
            }}>
                <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <div className="animate-fade-in">
                        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1.5rem' }}>
                            Redefining <span className="gradient-text">Career Navigation</span>
                        </h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: '1.6' }}>
                            NeuroNavi is an AI-powered platform designed to bridge the gap between education and employment. We use advanced psychometrics and machine learning to guide you toward your true potential.
                        </p>
                    </div>

                    {/* Abstract CSS Illustration */}
                    <div className="animate-float" style={{
                        width: '100%',
                        maxWidth: '800px',
                        height: '400px',
                        margin: '0 auto',
                        background: 'linear-gradient(135deg, var(--bg-white-05), rgba(255,255,255,0.01))',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '24px',
                        border: '1px solid var(--border-light)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative'
                    }}>
                        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: '24px' }}>
                            <div style={{ position: 'absolute', top: '20%', left: '20%', width: '200px', height: '200px', background: '#6366f1', filter: 'blur(100px)', opacity: 0.2 }}></div>
                            <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '200px', height: '200px', background: '#ec4899', filter: 'blur(100px)', opacity: 0.2 }}></div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', position: 'relative', zIndex: 2 }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '1.5rem', borderRadius: '50%', display: 'inline-flex', marginBottom: '1rem' }}>
                                    <Brain size={40} color="#818cf8" />
                                </div>
                                <h3 style={{ fontSize: '1.1rem' }}>AI Analysis</h3>
                            </div>
                            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                                <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '1.5rem', borderRadius: '50%', display: 'inline-flex', marginBottom: '1rem' }}>
                                    <Target size={40} color="#f472b6" />
                                </div>
                                <h3 style={{ fontSize: '1.1rem' }}>Precision Matching</h3>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1.5rem', borderRadius: '50%', display: 'inline-flex', marginBottom: '1rem' }}>
                                    <Globe size={40} color="#34d399" />
                                </div>
                                <h3 style={{ fontSize: '1.1rem' }}>Global Opportunities</h3>
                            </div>
                        </div>

                        {/* Connecting Lines (SVG) */}
                        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.3 }}>
                            <path d="M250 150 Q 400 250 550 150" stroke="url(#lineGradient)" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                            <defs>
                                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#6366f1" />
                                    <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section style={{ padding: '4rem 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our <span className="gradient-text">Mission</span></h2>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                                At NeuroNavi, we believe that every individual has a unique set of talents waiting to be discovered. Our mission is to democratize career guidance by making high-quality, data-driven insights accessible to everyone.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1.1rem' }}>
                                We strive to reduce the anxiety associated with career planning and replace it with clarity, confidence, and a clear roadmap to success.
                            </p>
                        </div>
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{ background: 'var(--bg-white-05)', padding: '1rem', borderRadius: '12px' }}>
                                    <Zap size={24} color="#fbbf24" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Innovation First</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Leveraging the latest in AI and psychology.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{ background: 'var(--bg-white-05)', padding: '1rem', borderRadius: '12px' }}>
                                    <Users size={24} color="#38bdf8" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Student Centric</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Built with the needs of students and job seekers in mind.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <div style={{ background: 'var(--bg-white-05)', padding: '1rem', borderRadius: '12px' }}>
                                    <Award size={24} color="#a78bfa" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Excellence</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Committed to the highest standards of accuracy and privacy.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team / Stats Section */}
            <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Making an <span className="gradient-text">Impact</span></h2>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
                        <div className="glass-card" style={{ padding: '2rem', minWidth: '200px' }}>
                            <h3 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#818cf8', marginBottom: '0.5rem' }}>50+</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Career Paths Mapped</p>
                        </div>
                        <div className="glass-card" style={{ padding: '2rem', minWidth: '200px' }}>
                            <h3 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#f472b6', marginBottom: '0.5rem' }}>1000+</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Skills Analyzed</p>
                        </div>
                        <div className="glass-card" style={{ padding: '2rem', minWidth: '200px' }}>
                            <h3 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#34d399', marginBottom: '0.5rem' }}>24/7</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>AI Availability</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;

