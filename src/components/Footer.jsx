import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--bg-white-05)',
            padding: '3rem 0 1.5rem',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <BrainCircuit size={28} color="#6366f1" />
                            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }} className="gradient-text">NeuroNavi</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                            AI-powered career navigation system helping students and professionals discover their perfect career path through cognitive profiling.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Quick Links</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Home</Link>
                            <Link to="/dashboard" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Dashboard</Link>
                            <Link to="/psychometric-test" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Take Test</Link>
                            <Link to="/ai-chatbot" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>AI Counselor</Link>
                        </div>
                    </div>

                    {/* Features */}
                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Features</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <a href="https://opal.google/?flow=drive:/1U93eizD3xznYaj6yWUa0pqUYkBfCAB5r&shared&mode=app" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Resume Analyzer</a>
                            <a href="https://opal.google/app/1zJdjwbOSWNcdNkEDD8mupQlDddGgIcmV" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Career & Jobs</a>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Contact Us</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <Mail size={16} />
                                <span>support@neuronavi.com</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <Phone size={16} />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <MapPin size={16} />
                                <span>San Francisco, CA</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                            <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                                <Github size={20} />
                            </a>
                            <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                                <Linkedin size={20} />
                            </a>
                            <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--bg-white-05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        © 2025 NeuroNavi. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Privacy Policy</a>
                        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Terms of Service</a>
                        <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

