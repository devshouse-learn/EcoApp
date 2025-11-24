import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>🌍 EcoApp</h1>
        </div>

        <div className="navbar-content">
          <div className="navbar-user">
            <span className="user-info">
              👤 {user?.name} <span className="eco-score">⭐ {user?.ecoScore || 0} pts</span>
            </span>
            <span className="user-level">Nivel {user?.level || 1}</span>
          </div>

          <button className="btn-logout" onClick={logout}>
            🚪 Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
