import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrainCircuit, Menu, X, User as UserIcon, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../index.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDark, setIsDark] = useState(true);
    const location = useLocation();
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'light') {
            setIsDark(false);
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
            setIsDark(false);
        } else {
            document.body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark');
            setIsDark(true);
        }
    };

    const toggleMenu = () => setIsOpen(!isOpen);
    const isActive = (path) => location.pathname === path;

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            background: 'var(--nav-bg)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--nav-border)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                    <BrainCircuit size={32} color="#6366f1" />
                    <span className="gradient-text">NeuroNavi</span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/" style={{ color: isActive('/') ? '#6366f1' : 'inherit', transition: 'color 0.3s' }}>Home</Link>
                    <Link to="/about" style={{ transition: 'color 0.3s' }}>About</Link>

                    {currentUser ? (
                        <>
                            <Link to="/dashboard" style={{ color: isActive('/dashboard') ? '#6366f1' : 'inherit', transition: 'color 0.3s' }}>Dashboard</Link>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem' }}>
                                <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>
                                    {currentUser.photoURL ? (
                                        <img src={currentUser.photoURL} alt="Profile" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                                    ) : (
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <UserIcon size={16} color="white" />
                                        </div>
                                    )}
                                    <span style={{ fontSize: '0.9rem' }}>{currentUser.displayName?.split(' ')[0]}</span>
                                </Link>
                                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem', border: '1px solid rgba(255,255,255,0.2)' }}>
                                    <LogOut size={16} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1.5rem' }}>Login</Link>
                            <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>Get Started</Link>
                        </div>
                    )}
                    <button onClick={toggleTheme} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', background: 'transparent', border: '1px solid var(--text-secondary)', color: 'var(--text-primary)', cursor: 'pointer' }}>
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>

                {/* Mobile Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={toggleTheme} className="mobile-toggle" style={{ display: 'none', background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
                        {isDark ? <Sun size={24} /> : <Moon size={24} />}
                    </button>
                    <button className="mobile-toggle" onClick={toggleMenu} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', display: 'none', cursor: 'pointer' }}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '80px',
                    left: 0,
                    right: 0,
                    background: 'var(--bg-secondary)',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                    borderBottom: '1px solid var(--nav-border)'
                }}>
                    <Link to="/" onClick={toggleMenu}>Home</Link>
                    <Link to="/about" onClick={toggleMenu}>About</Link>
                    {currentUser ? (
                        <>
                            <Link to="/dashboard" onClick={toggleMenu}>Dashboard</Link>
                            <Link to="/profile" onClick={toggleMenu}>Profile</Link>
                            <button onClick={() => { handleLogout(); toggleMenu(); }} className="btn btn-outline" style={{ justifyContent: 'center' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={toggleMenu} className="btn btn-outline" style={{ justifyContent: 'center' }}>Login</Link>
                            <Link to="/register" onClick={toggleMenu} className="btn btn-primary" style={{ justifyContent: 'center' }}>Get Started</Link>
                        </>
                    )}
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
