import React, { useState, useEffect, useCallback } from 'react';
import { MapPin, DollarSign, Briefcase, Filter, Search, ExternalLink, Loader, List, Map } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchJobs } from '../services/jobService';
import JobMap from '../components/JobMap';

const JobSuggestions = () => {
    const { userProfile } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
    const [filters, setFilters] = useState({
        query: '',
        location: userProfile?.location || '',
    });

    const handleSearch = useCallback(async () => {
        setLoading(true);
        try {
            const results = await fetchJobs({
                query: filters.query || 'Developer', // Default query if empty
                location: filters.location || 'Remote'
            });
            setJobs(results);
        } catch (error) {
            console.error('Error loading jobs:', error);
        } finally {
            setLoading(false);
        }
    }, [filters.query, filters.location]);

    useEffect(() => {
        handleSearch();
    }, [handleSearch]);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Job <span className="gradient-text">Suggestions</span></h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Curated opportunities based on your profile and preferences.</p>
                </div>

                {/* Filters */}
                <div className="glass-card" style={{ marginBottom: '2rem', padding: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
                        <Search size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                        <input
                            type="text"
                            name="query"
                            className="form-input"
                            placeholder="Search by role (e.g. React Developer)..."
                            style={{ paddingLeft: '3rem' }}
                            value={filters.query}
                            onChange={handleFilterChange}
                            onKeyPress={handleKeyPress}
                        />
                    </div>
                    <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
                        <MapPin size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                        <input
                            type="text"
                            name="location"
                            className="form-input"
                            placeholder="Location (e.g. New York)..."
                            style={{ paddingLeft: '3rem' }}
                            value={filters.location}
                            onChange={handleFilterChange}
                            onKeyPress={handleKeyPress}
                        />
                    </div>
                    <button onClick={handleSearch} className="btn btn-primary" disabled={loading}>
                        {loading ? <Loader className="animate-spin" size={20} /> : <Filter size={20} />}
                        {loading ? 'Searching...' : 'Filter'}
                    </button>
                </div>

                {/* View Toggle */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
                    <div style={{ background: 'var(--bg-white-05)', padding: '0.3rem', borderRadius: '10px', display: 'flex', gap: '0.5rem' }}>
                        <button
                            onClick={() => setViewMode('list')}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                background: viewMode === 'list' ? 'var(--gradient-main)' : 'transparent',
                                border: 'none',
                                color: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <List size={18} /> List
                        </button>
                        <button
                            onClick={() => setViewMode('map')}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                background: viewMode === 'map' ? 'var(--gradient-main)' : 'transparent',
                                border: 'none',
                                color: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Map size={18} /> Map
                        </button>
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem' }}>
                        <div style={{ width: '50px', height: '50px', border: '3px solid rgba(99, 102, 241, 0.3)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }}></div>
                        <p style={{ color: 'var(--text-secondary)' }}>Finding the best jobs for you...</p>
                        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                    </div>
                ) : viewMode === 'map' ? (
                    <JobMap jobs={jobs} />
                ) : jobs.length > 0 ? (
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {jobs.map((job) => (
                            <div key={job.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.01)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{job.title}</h3>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{job.company}</p>
                                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={16} /> {job.location}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Briefcase size={16} /> {job.source}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><DollarSign size={16} /> {job.salary}</span>
                                        </div>
                                        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                            {job.description}
                                        </p>
                                    </div>

                                    <div style={{ textAlign: 'right', minWidth: '150px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                                        <div style={{ marginBottom: '1rem' }}>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Posted: {new Date(job.posted).toLocaleDateString()}</span>
                                        </div>
                                        <a
                                            href={job.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary"
                                            style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}
                                        >
                                            Apply Now <ExternalLink size={16} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
                        <p>No jobs found matching your criteria. Try adjusting your filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobSuggestions;

