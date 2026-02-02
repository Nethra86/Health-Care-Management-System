import React from 'react';

const Wellness = () => {
    const tips = [
        {
            title: "Heart-Healthy Nutrition",
            category: "Cardiovascular",
            desc: "Focus on Omega-3 fatty acids (salmon, walnuts), leafy greens, and berries. Avoid trans fats and limit sodium to manage blood pressure effectively.",
            image: "https://images.unsplash.com/photo-1460672985063-6764ac8b9c74?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Diabetes Management",
            category: "Endocrine",
            desc: "Prioritize low-glycemic index foods like lentils, non-starchy vegetables, and whole grains. Maintain consistent meal timing to stabilize glucose levels.",
            image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Bone & Joint Longevity",
            category: "Orthopedic",
            desc: "Ensure adequate Calcium and Vitamin D intake through fortified foods. Incorporate low-impact weight-bearing exercises to maintain bone density.",
            image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Kidney Health & Filtration",
            category: "Renal",
            desc: "Limit processed foods high in phosphorus and potassium. Stay hydrated to help kidneys clear sodium and toxins from the blood.",
            image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Vision & Optical Care",
            category: "Ophthalmology",
            desc: "Consume foods rich in Vitamin A and Lutein (carrots, spinach). Follow the 20-20-20 rule to reduce digital eye strain.",
            image: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Immune System Resilience",
            category: "Immunology",
            desc: "Incorporate Vitamin C (citrus fruits) and Zinc (seeds, legumes). Prioritize fermented foods to support a healthy gut microbiome.",
            image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Advanced Sleep Hygiene",
            category: "Neurological",
            desc: "Maintain a consistent sleep schedule even on weekends. Optimize your environment with dark, cool settings to enhance REM cycle recovery.",
            image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Precision Stress Control",
            category: "Mental Health",
            desc: "Implement evidence-based box breathing (4-4-4-4 technique) to regulate cortisol levels and reduce systemic inflammation.",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Hydration & Metabolism",
            category: "General Health",
            desc: "Aim for 3-4 liters of filtered water daily. Proper hydration is essential for cellular repair and optimal metabolic function.",
            image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Spinal Decompression",
            category: "Musculoskeletal",
            desc: "Practice daily dead hangs to create space between vertebrae, alleviating back pressure and improving grip strength.",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <div style={{ padding: '2rem 0' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem' }}>Wellness & Longevity</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem' }}>Expert-curated insights for a healthier lifestyle.</p>

            <div className="dashboard-grid">
                {tips.map((tip, index) => (
                    <div key={index} className="glass-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <img
                            src={tip.image}
                            alt={tip.title}
                            style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                        />
                        <div style={{ padding: '1.5rem', borderTop: '4px solid var(--secondary)' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: '700', textTransform: 'uppercase' }}>{tip.category}</span>
                            <h3 style={{ margin: '0.5rem 0 1rem' }}>{tip.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>{tip.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Wellness;
