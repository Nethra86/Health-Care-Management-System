import { useState, useEffect } from 'react';
import axios from 'axios';

const HealthMetrics = () => {
    const [metrics, setMetrics] = useState([]);
    const [formData, setFormData] = useState({
        weight: '',
        bloodPressure: '',
        glucose: '',
        heartRate: '',
        date: ''
    });

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        if (userInfo) {
            fetchMetrics();
        }
    }, []);

    const fetchMetrics = async () => {
        try {
            const { data } = await axios.get(`http://127.0.0.1:5000/api/metrics/${userInfo._id}`);
            setMetrics(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://127.0.0.1:5000/api/metrics', {
                ...formData,
                patient: userInfo._id
            });
            alert('Metrics recorded');
            fetchMetrics();
        } catch (error) {
            alert('Recording failed');
        }
    };

    return (
        <div className="container">
            <h1>Health Metrics Dashboard</h1>
            <div className="dashboard-grid">
                <div className="glass-card">
                    <h3>Log New Metrics</h3>
                    <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
                        <input name="weight" type="number" placeholder="Weight (kg)" onChange={(e) => setFormData({ ...formData, weight: e.target.value })} />
                        <input name="bloodPressure" type="text" placeholder="Blood Pressure (e.g. 120/80)" onChange={(e) => setFormData({ ...formData, bloodPressure: e.target.value })} />
                        <input name="glucose" type="number" placeholder="Glucose (mg/dL)" onChange={(e) => setFormData({ ...formData, glucose: e.target.value })} />
                        <input name="heartRate" type="number" placeholder="Heart Rate (bpm)" onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })} />
                        <input name="date" type="date" onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                        <button type="submit">Save Metrics</button>
                    </form>
                </div>

                <div className="glass-card">
                    <h3>Metric History</h3>
                    <div style={{ marginTop: '1rem' }}>
                        {metrics.map(m => (
                            <div key={m._id} className="metric-item">
                                <div>
                                    <strong>{new Date(m.date).toLocaleDateString()}</strong>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                        BP: {m.bloodPressure || '-'} | HR: {m.heartRate || '-'}
                                    </div>
                                </div>
                                <div className="value">
                                    {m.weight} kg
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HealthMetrics;
