import { useState, useEffect } from 'react';
import axios from 'axios';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [formData, setFormData] = useState({
        doctor: '',
        date: '',
        reason: ''
    });

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        if (userInfo) {
            fetchAppointments();
        }
    }, []);

    const fetchAppointments = async () => {
        try {
            const { data } = await axios.get(`http://127.0.0.1:5000/api/appointments/${userInfo._id}`);
            setAppointments(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://127.0.0.1:5000/api/appointments', {
                ...formData,
                patient: userInfo._id
            });
            alert('Appointment booked successfully');
            fetchAppointments();
        } catch (error) {
            alert('Booking failed');
        }
    };

    return (
        <div className="container">
            <h1 style={{ marginBottom: '2rem' }}>Book Appointment</h1>
            <div className="dashboard-grid">
                <div className="glass-card">
                    <h3>New Appointment</h3>
                    <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
                        <select
                            name="doctor"
                            onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                            required
                        >
                            <option value="">Select Doctor</option>
                            <option value="Dr. Smith (Cardiology)">Dr. Smith (Cardiology)</option>
                            <option value="Dr. Johnson (Neurology)">Dr. Johnson (Neurology)</option>
                            <option value="Dr. Williams (Dermatology)">Dr. Williams (Dermatology)</option>
                        </select>
                        <input
                            type="datetime-local"
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Reason for visit"
                            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                            required
                        />
                        <button type="submit">Confirm Appointment</button>
                    </form>
                </div>

                <div className="glass-card">
                    <h3>Your Schedule</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Doctor</th>
                                <th>Date & Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map(apt => (
                                <tr key={apt._id}>
                                    <td>{apt.doctor}</td>
                                    <td>{new Date(apt.date).toLocaleString()}</td>
                                    <td>
                                        <span className={`status-badge status-${apt.status}`}>
                                            {apt.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Appointments;
