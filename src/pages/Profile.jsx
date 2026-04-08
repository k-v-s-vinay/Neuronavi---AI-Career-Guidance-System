import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Briefcase, MapPin, Phone, Calendar, Save, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { currentUser, userProfile, updateUserProfile } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        userType: 'student',
        bio: '',
        skills: '',
        experience: '',
        education: ''
    });

    useEffect(() => {
        if (currentUser && userProfile) {
            setFormData({
                name: userProfile.name || currentUser.displayName || '',
                email: currentUser.email || '',
                phone: userProfile.phone || '',
                location: userProfile.location || '',
                userType: userProfile.userType || 'student',
                bio: userProfile.bio || '',
                skills: userProfile.skills || '',
                experience: userProfile.experience || '',
                education: userProfile.education || ''
            });
        }
    }, [currentUser, userProfile]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');
            setSuccess('');

            await updateUserProfile({
                ...formData,
                profileCompleted: true,
                updatedAt: new Date()
            });

            setSuccess('Profile updated successfully!');
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to update profile. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                        My <span className="gradient-text">Profile</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your personal information and preferences</p>
                </div>

                {/* Profile Card */}
                <div className="glass-card" style={{ marginBottom: '2rem' }}>
                    {/* Profile Header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border-light)' }}>
                        <div style={{ position: 'relative' }}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                borderRadius: '50%',
                                background: currentUser?.photoURL ? 'transparent' : 'var(--gradient-main)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '3rem',
                                fontWeight: 'bold',
                                overflow: 'hidden'
                            }}>
                                {currentUser?.photoURL ? (
                                    <img src={currentUser.photoURL} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    formData.name.charAt(0).toUpperCase() || 'U'
                                )}
                            </div>
                            <button
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    right: 0,
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--accent-primary)',
                                    border: '3px solid var(--bg-primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer'
                                }}
                                title="Change photo"
                            >
                                <Camera size={20} color="white" />
                            </button>
                        </div>
                        <div>
                            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{formData.name || 'User'}</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{formData.email}</p>
                            <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '20px', fontSize: '0.85rem', color: '#818cf8' }}>
                                {formData.userType === 'student' ? 'Student' : formData.userType === 'graduate' ? 'Graduate' : 'Job Seeker'}
                            </div>
                        </div>
                    </div>

                    {/* Success/Error Messages */}
                    {success && (
                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem' }}>
                            {success}
                        </div>
                    )}
                    {error && (
                        <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem' }}>
                            {error}
                        </div>
                    )}

                    {/* Profile Form */}
                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                            {/* Name */}
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <div style={{ position: 'relative' }}>
                                    <User size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-input"
                                        placeholder="John Doe"
                                        style={{ paddingLeft: '3rem' }}
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email (Read-only) */}
                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-input"
                                        style={{ paddingLeft: '3rem', opacity: 0.7, cursor: 'not-allowed' }}
                                        value={formData.email}
                                        disabled
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="form-group">
                                <label className="form-label">Phone Number</label>
                                <div style={{ position: 'relative' }}>
                                    <Phone size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        className="form-input"
                                        placeholder="+1 (555) 123-4567"
                                        style={{ paddingLeft: '3rem' }}
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            {/* Location */}
                            <div className="form-group">
                                <label className="form-label">Location</label>
                                <div style={{ position: 'relative' }}>
                                    <MapPin size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="text"
                                        name="location"
                                        className="form-input"
                                        placeholder="San Francisco, CA"
                                        style={{ paddingLeft: '3rem' }}
                                        value={formData.location}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            {/* User Type */}
                            <div className="form-group">
                                <label className="form-label">I am a...</label>
                                <div style={{ position: 'relative' }}>
                                    <Briefcase size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                                    <select
                                        name="userType"
                                        className="form-input"
                                        style={{ paddingLeft: '3rem', appearance: 'none', cursor: 'pointer' }}
                                        value={formData.userType}
                                        onChange={handleChange}
                                    >
                                        <option value="student">Student</option>
                                        <option value="graduate">Graduate</option>
                                        <option value="job_seeker">Job Seeker</option>
                                    </select>
                                    <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}>▼</div>
                                </div>
                            </div>

                            {/* Experience */}
                            <div className="form-group">
                                <label className="form-label">Years of Experience</label>
                                <div style={{ position: 'relative' }}>
                                    <Calendar size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="text"
                                        name="experience"
                                        className="form-input"
                                        placeholder="e.g., 2 years"
                                        style={{ paddingLeft: '3rem' }}
                                        value={formData.experience}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Bio */}
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="form-label">Bio</label>
                            <textarea
                                name="bio"
                                className="form-input"
                                placeholder="Tell us about yourself..."
                                rows={4}
                                value={formData.bio}
                                onChange={handleChange}
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        {/* Skills */}
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="form-label">Skills (comma-separated)</label>
                            <textarea
                                name="skills"
                                className="form-input"
                                placeholder="e.g., JavaScript, React, Python, Data Analysis"
                                rows={3}
                                value={formData.skills}
                                onChange={handleChange}
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        {/* Education */}
                        <div className="form-group" style={{ marginBottom: '2rem' }}>
                            <label className="form-label">Education</label>
                            <textarea
                                name="education"
                                className="form-input"
                                placeholder="e.g., Bachelor's in Computer Science, XYZ University"
                                rows={3}
                                value={formData.education}
                                onChange={handleChange}
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button
                                type="button"
                                onClick={() => navigate('/dashboard')}
                                className="btn btn-outline"
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                                style={{ opacity: loading ? 0.7 : 1 }}
                            >
                                <Save size={20} />
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;

