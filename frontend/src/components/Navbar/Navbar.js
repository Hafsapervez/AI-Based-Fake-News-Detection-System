import React from 'react';
import './Navbar.css';
import logo from '../../assets/logo1.png';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onLogout, setActiveSection }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    if (onLogout) onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
         <img src={logo} alt="App Logo" />
       
        <span className="title"></span>
      </div>

      <div className="navbar-center">
        <span className="navbar-title">Falsify Free</span>
      </div>

      <div className="navbar-links">
        <span
          className="nav-hover-link"
          onMouseEnter={() => setActiveSection('about')}
          onMouseLeave={() => setActiveSection('')}
        >
          About
        </span>
        <span
          className="nav-hover-link"
          onMouseEnter={() => setActiveSection('services')}
          onMouseLeave={() => setActiveSection('')}
        >
          Services
        </span>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

