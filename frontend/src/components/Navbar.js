import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📚 LibraNova
        </Link>
        
        <div className="nav-menu">
          <Link to="/catalog" className="nav-link">Catalog</Link>
          
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/transactions" className="nav-link">My Books</Link>
              
              {(user.role === 'admin' || user.role === 'librarian') && (
                <>
                  <Link to="/analytics" className="nav-link">Analytics</Link>
                  <Link to="/admin" className="nav-link">Admin</Link>
                </>
              )}
              
              <Link to="/profile" className="nav-link">
                👤 {user.name}
              </Link>
              <button onClick={handleLogout} className="nav-btn logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn">Login</Link>
              <Link to="/register" className="nav-btn primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
