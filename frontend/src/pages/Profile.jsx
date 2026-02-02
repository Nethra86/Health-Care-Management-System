import React, { useState, useEffect } from 'react';
import userService from '../services/userService';

const Profile = () => {
    const [user, setUser] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        profilePhoto: '',
        address: '',
        medicalHistory: '',
        bloodType: '',
        specialization: '',
        education: '',
        hospitalName: '',
        availability: '',
        role: ''
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                if (userInfo && userInfo.token) {
                    const data = await userService.getUserProfile(userInfo.token);
                    setUser(prev => ({
                        ...prev,
                        name: data.name,
                        email: data.email,
                        profilePhoto: data.profilePhoto || '',
                        address: data.address || '',
                        medicalHistory: data.medicalHistory || '',
                        bloodType: data.bloodType || '',
                        specialization: data.specialization || '',
                        education: data.education || '',
                        hospitalName: data.hospitalName || '',
                        availability: data.availability || '',
                        role: data.role
                    }));
                }
            } catch (err) {
                setMessage(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (user.password !== user.confirmPassword) {
            setMessage('Passwords do not match');
            return;
        }

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const updatedUser = await userService.updateUserProfile(
                {
                    name: user.name,
                    email: user.email,
                    password: user.password,
                    profilePhoto: user.profilePhoto,
                    address: user.address,
                    medicalHistory: user.medicalHistory,
                    bloodType: user.bloodType,
                    specialization: user.specialization,
                    education: user.education,
                    hospitalName: user.hospitalName,
                    availability: user.availability
                },
                userInfo.token
            );

            // Update local storage if needed (optional)
            const newUserInfo = { ...userInfo, ...updatedUser };
            localStorage.setItem('userInfo', JSON.stringify(newUserInfo));

            setSuccess(true);
            setMessage('Profile updated successfully');
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            setMessage(err.response?.data?.message || err.message);
        }
    };

    if (loading) return <div className="loading" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading sophisticated profile...</div>;

    const UserIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
    );

    const MailIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
    );

    const MapPinIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
    );

    const ShieldIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
    );

    const ActivityIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
    );

    return (
        <div className="profile-grid">
            {/* Sidebar Perspective */}
            <aside className="profile-sidebar glass-card sidebar-content">
                <div className="avatar-wrapper" style={{ margin: '0 auto 1.5rem' }}>
                    <img
                        src={user.profilePhoto || 'https://via.placeholder.com/150'}
                        alt="Profile"
                        className="profile-avatar"
                        style={{ width: '120px', height: '120px' }}
                    />
                </div>
                <h2 style={{ marginBottom: '0.5rem' }}>{user.name}</h2>
                <div className="premium-badge">Verified Patient</div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1.5rem' }}>
                    Member since January 2026
                </p>
                <div style={{ marginTop: '2rem', textAlign: 'left' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Avatar URL</label>
                    <input
                        type="text"
                        name="profilePhoto"
                        value={user.profilePhoto}
                        onChange={handleChange}
                        placeholder="Image URL"
                        style={{ padding: '0.75rem', fontSize: '0.85rem' }}
                    />
                </div>
            </aside>

            {/* Main Content Areas */}
            <main className="profile-info-main">
                {message && (
                    <div className={success ? 'success-message' : 'error-message'} style={{ marginBottom: '1rem' }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Section 1: Basic Information */}
                    <section className="glass-card info-card" style={{ marginBottom: '2rem' }}>
                        <div className="card-header">
                            <div className="card-icon"><UserIcon /></div>
                            <h3 className="card-title">Personal Information</h3>
                        </div>
                        <div className="input-row">
                            <div className="input-group">
                                <label><UserIcon /> Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={user.name}
                                    onChange={handleChange}
                                    placeholder="Your Name"
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label><MailIcon /> Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={user.email}
                                    onChange={handleChange}
                                    placeholder="Your Email"
                                    required
                                />
                            </div>
                        </div>
                        <div className="input-group">
                            <label><MapPinIcon /> Residential Address</label>
                            <textarea
                                name="address"
                                value={user.address}
                                onChange={handleChange}
                                placeholder="Your full address"
                                rows="3"
                            />
                        </div>
                    </section>

                    {/* Section 2: Health Profile */}
                    <section className="glass-card info-card" style={{ marginBottom: '2rem' }}>
                        <div className="card-header">
                            <div className="card-icon"><ActivityIcon /></div>
                            <h3 className="card-title">Health Profile</h3>
                        </div>
                        <div className="input-group">
                            <label>Blood Type</label>
                            <input
                                type="text"
                                name="bloodType"
                                value={user.bloodType}
                                onChange={handleChange}
                                placeholder="e.g. A+"
                                style={{ width: '150px' }}
                            />
                        </div>
                        <div className="input-group">
                            <label>Medical History Details</label>
                            <textarea
                                name="medicalHistory"
                                value={user.medicalHistory}
                                onChange={handleChange}
                                placeholder="Summary of medical conditions..."
                                rows="4"
                            />
                        </div>
                    </section>

                    {/* Section 3: Security */}
                    <section className="glass-card info-card" style={{ marginBottom: '2rem' }}>
                        <div className="card-header">
                            <div className="card-icon"><ShieldIcon /></div>
                            <h3 className="card-title">Account Security</h3>
                        </div>
                        <div className="input-row">
                            <div className="input-group">
                                <label>New Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={user.password}
                                    onChange={handleChange}
                                    placeholder="Leave blank to keep same"
                                />
                            </div>
                            <div className="input-group">
                                <label>Confirm New Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={user.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Re-type password"
                                />
                            </div>
                        </div>
                    </section>

                    <button
                        type="submit"
                        style={{
                            padding: '1.25rem',
                            fontSize: '1.1rem',
                            background: 'linear-gradient(135deg, var(--secondary), #d97706)',
                            boxShadow: '0 10px 30px rgba(245, 158, 11, 0.4)'
                        }}
                    >
                        Save & Update Profile
                    </button>
                </form>
            </main>
        </div>
    );
};

export default Profile;
