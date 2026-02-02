import React from 'react';

const Exercise = () => {
    const exercises = [
        {
            name: "Steady-State Rowing",
            category: "Cardio",
            goal: "Vascular Efficiency",
            usedFor: "Improving heart stroke volume and systemic circulation.",
            image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&q=80&w=800",
            muscles: "Back, Legs, Core"
        },
        {
            name: "Goblet Squats",
            category: "Strength",
            goal: "Functional Mobility",
            usedFor: "Core stabilization and lower body compound strength.",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
            muscles: "Quads, Glutes, Core"
        },
        {
            name: "Dynamic Yoga Flow",
            category: "Flexibility",
            goal: "Vagus Nerve Toning",
            usedFor: "Reducing systemic cortisol and improving joint range of motion.",
            image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
            muscles: "Full Body"
        },
        {
            name: "High-Intensity Sprints",
            category: "HIIT",
            goal: "Mitochondrial Bioenergetics",
            usedFor: "Boosting metabolic rate and insulin sensitivity.",
            image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800",
            muscles: "Lower Body, Core"
        },
        {
            name: "Dead Hangs",
            category: "Stability",
            goal: "Spinal Decompression",
            usedFor: "Relieving vertebral pressure and improving grip strength.",
            image: "https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&q=80&w=800",
            muscles: "Forearms, Lats, Shoulders"
        },
        {
            name: "Plank Variations",
            category: "Core",
            goal: "Postural Integrity",
            usedFor: "Strengthening transverse abdominis for spinal support.",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800",
            muscles: "Core, Shoulders"
        }
    ];

    return (
        <div style={{ padding: '2rem 0' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem' }}>Precision Exercise Directory</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem' }}>Targeted movement protocols for optimal health outcomes.</p>

            <div className="dashboard-grid">
                {exercises.map((ex, index) => (
                    <div key={index} className="glass-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <img
                            src={ex.image}
                            alt={ex.name}
                            style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                        />
                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>{ex.category}</span>
                                <span style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-muted)' }}>{ex.muscles}</span>
                            </div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{ex.name}</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: '600', marginBottom: '1rem' }}>{ex.goal}</p>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{ex.usedFor}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Exercise;
