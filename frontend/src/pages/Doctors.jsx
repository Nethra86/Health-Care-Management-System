import React from 'react';

const Doctors = () => {
    const doctors = [
        {
            name: "Dr. Sarah Johnson",
            specialization: "Cardiology",
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200",
            experience: "12+ Years",
            availability: "Mon, Wed, Fri"
        },
        {
            name: "Dr. Michael Chen",
            specialization: "Neurology",
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200",
            experience: "10+ Years",
            availability: "Tue, Thu"
        },
        {
            name: "Dr. Elena Rodriguez",
            specialization: "Pediatrics",
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200",
            experience: "8+ Years",
            availability: "Mon - Sat"
        }
    ];

    return (
        <div style={{ padding: '2rem 0' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>Our World-Class Specialists</h1>
            <div className="dashboard-grid">
                {doctors.map((dr, index) => (
                    <div key={index} className="glass-card" style={{ textAlign: 'center' }}>
                        <img
                            src={dr.image}
                            alt={dr.name}
                            style={{ width: '120px', height: '120px', borderRadius: '50%', marginBottom: '1.5rem', border: '3px solid var(--secondary)' }}
                        />
                        <h3 style={{ color: 'var(--secondary)' }}>{dr.name}</h3>
                        <p style={{ color: 'var(--text-main)', fontWeight: '600' }}>{dr.specialization}</p>
                        <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left', fontSize: '0.9rem' }}>
                            <div className="metric-item">
                                <span>Exp:</span>
                                <span className="value">{dr.experience}</span>
                            </div>
                            <div className="metric-item">
                                <span>Slots:</span>
                                <span className="value">Available</span>
                            </div>
                        </div>
                        <button style={{ marginTop: '1.5rem', background: 'var(--secondary)' }}>Book Consultation</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Doctors;
