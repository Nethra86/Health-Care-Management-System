import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;

    const logoutHandler = () => {
        localStorage.removeItem('userInfo');
        setIsMenuOpen(false);
        navigate('/login');
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo" onClick={closeMenu}>HMS</Link>

            <div className="nav-container">
                <button
                    className={`hamburger-btn ${isMenuOpen ? 'open' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle Menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className={`drawer-overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>

                <div className={`nav-drawer ${isMenuOpen ? 'active' : ''}`}>
                    <div className="drawer-header">
                        <Link to="/" className="nav-logo" onClick={closeMenu}>HMS</Link>
                        <button className="close-btn" onClick={closeMenu}>&times;</button>
                    </div>

                    <div className="drawer-links">
                        {userInfo ? (
                            <>
                                <div className="user-info-drawer">
                                    {userInfo.profilePhoto && (
                                        <img
                                            src={userInfo.profilePhoto}
                                            alt="Profile"
                                            className="drawer-avatar"
                                        />
                                    )}
                                    <div className="user-details-drawer">
                                        <span className="user-name">Hi, {userInfo.name}</span>
                                        <span className="user-role">Verified Patient</span>
                                    </div>
                                </div>
                                <hr className="drawer-divider" />
                                <Link to="/profile" onClick={closeMenu}>Profile</Link>
                                <Link to="/appointments" onClick={closeMenu}>Appointments</Link>
                                <Link to="/metrics" onClick={closeMenu}>Metrics</Link>
                                <Link to="/wellness" onClick={closeMenu}>Wellness</Link>
                                <Link to="/exercise" onClick={closeMenu}>Exercise</Link>
                                <button onClick={logoutHandler} className="logout-btn">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={closeMenu}>Login</Link>
                                <Link to="/register" className="get-started-btn" onClick={closeMenu}>
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
