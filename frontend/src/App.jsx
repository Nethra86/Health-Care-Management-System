import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Appointments from './pages/Appointments';
import HealthMetrics from './pages/HealthMetrics';
import Profile from './pages/Profile';
import Doctors from './pages/Doctors';
import Wellness from './pages/Wellness';
import Exercise from './pages/Exercise';

const Home = () => {
  const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;

  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1.5rem' }}>
        {userInfo ? `Welcome Back, ${userInfo.name}` : 'Modern Healthcare, Redefined.'}
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
        {userInfo
          ? `Welcome Back, ${userInfo.name}. Access your health metrics or browse our wellness guides today.`
          : 'Track your health metrics, explore wellness insights, and manage your medical history in a single, sophisticated interface.'
        }
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        {userInfo ? (
          <>
            <Link to="/appointments" style={{ textDecoration: 'none' }}>
              <button style={{ padding: '1rem 2rem' }}>Book Appointment</button>
            </Link>
            <Link to="/metrics" style={{ textDecoration: 'none' }}>
              <button className="secondary" style={{ padding: '1rem 2rem' }}>Health Dashboard</button>
            </Link>
          </>
        ) : (
          <Link to="/register" style={{ textDecoration: 'none' }}>
            <button style={{ padding: '1rem 2rem' }}>Experience HMS</button>
          </Link>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/metrics" element={<HealthMetrics />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/exercise" element={<Exercise />} />
        </Routes>
      </div>
    </Router>
  );
}

// Helper Link for button
import { Link } from 'react-router-dom';

export default App;
