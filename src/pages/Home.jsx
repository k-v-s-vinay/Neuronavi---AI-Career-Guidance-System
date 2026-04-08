import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Compass, TrendingUp, Users, ArrowRight, Star } from 'lucide-react';
import '../index.css';

const Home = () => {
    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
            {/* Hero Section */}
            <section style={{
                padding: '6rem 0',
                position: 'relative',
                overflow: 'hidden',
                background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)'
            }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                    <div className="animate-fade-in">
                        <div style={{
                            display: 'inline-block',
                            padding: '0.5rem 1rem',
                            background: 'rgba(99, 102, 241, 0.1)',
                            borderRadius: '50px',
                            color: '#818cf8',
                            marginBottom: '1.5rem',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                        }}>
                            ✨ AI-Powered Career Guidance
                        </div>
                        <h1 style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '1.5rem', fontWeight: '800' }}>
                            Discover Your Perfect <br />
                            <span className="gradient-text">Career Path</span> with AI
                        </h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px' }}>
                            NeuroNavi uses advanced cognitive, behavioral, and psychological profiling to map your unique potential to the perfect career.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/register" className="btn btn-primary">
                                Get Started <ArrowRight size={20} />
                            </Link>
                            <Link to="/login" className="btn btn-outline">
                                Login
                            </Link>
                        </div>

                        <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem' }}>
                            <div>
                                <h3 style={{ fontSize: '2rem', fontWeight: 'bold' }}>10k+</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Students Guided</p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '2rem', fontWeight: 'bold' }}>95%</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Success Rate</p>
                            </div>
                        </div>
                    </div>

                    <div className="animate-float" style={{ position: 'relative' }}>
                        {/* Abstract Illustration */}
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            height: '500px',
                            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))',
                            borderRadius: '30px',
                            border: '1px solid var(--border-light)',
                            backdropFilter: 'blur(20px)',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                            <Brain size={120} color="#6366f1" style={{ filter: 'drop-shadow(0 0 20px rgba(99, 102, 241, 0.5))' }} />

                            {/* Floating Icons */}
                            <div style={{ position: 'absolute', top: '20%', left: '10%', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }} className="animate-float">
                                <Compass size={32} color="#ec4899" />
                            </div>
                            <div style={{ position: 'absolute', bottom: '20%', right: '10%', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', animationDelay: '1s' }} className="animate-float">
                                <TrendingUp size={32} color="#10b981" />
                            </div>
                            <div style={{ position: 'absolute', top: '50%', right: '-5%', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', animationDelay: '2s' }} className="animate-float">
                                <Users size={32} color="#f59e0b" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Preview */}
            <section style={{ padding: '6rem 0', background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Choose <span className="gradient-text">NeuroNavi?</span></h2>
                        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                            Our AI-driven approach goes beyond simple aptitude tests to understand the real you.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {[
                            { icon: <Brain size={40} color="#6366f1" />, title: "Cognitive Profiling", desc: "Deep analysis of your thinking patterns and problem-solving abilities." },
                            { icon: <Compass size={40} color="#ec4899" />, title: "Career Mapping", desc: "AI-generated career paths tailored to your unique personality profile." },
                            { icon: <TrendingUp size={40} color="#10b981" />, title: "Growth Tracking", desc: "Monitor your progress and skill development over time." }
                        ].map((feature, index) => (
                            <div key={index} className="glass-card" style={{ transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                <div style={{ marginBottom: '1.5rem' }}>{feature.icon}</div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
        @media (max-width: 968px) {
          .container { grid-template-columns: 1fr !important; }
          h1 { fontSize: 2.5rem !important; }
        }
      `}</style>
        </div>
    );
};

export default Home;

