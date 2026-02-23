import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Transform Your Library Into a <span className="accent">Digital Hub</span></h1>
          <p>Modern library management system with intuitive cataloguing, seamless resource tracking, and powerful analytics.</p>
          <div className="cta-buttons">
            <Link to="/catalog" className="btn btn-primary">Browse Catalog</Link>
            <Link to="/register" className="btn btn-secondary">Get Started</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">10,000+</div>
              <div className="stat-label">Books</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">5,000+</div>
              <div className="stat-label">Members</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">95%</div>
              <div className="stat-label">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Comprehensive Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🎯</span>
            <h3>Intuitive Cataloguing</h3>
            <p>Effortlessly organize all resource types with intelligent tagging and metadata management.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">📊</span>
            <h3>Advanced Analytics</h3>
            <p>Gain insights into collection usage and patron behavior with comprehensive dashboards.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">🔄</span>
            <h3>Real-Time Tracking</h3>
            <p>Monitor resource availability and circulation patterns with automated notifications.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">💻</span>
            <h3>Multi-Format Support</h3>
            <p>Seamlessly integrate physical books, e-books, audiobooks, and multimedia.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">🔍</span>
            <h3>Smart Search</h3>
            <p>Powerful search with filters and AI-powered recommendations.</p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">👥</span>
            <h3>User Management</h3>
            <p>Comprehensive patron profiles with borrowing history and preferences.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Modernize Your Library?</h2>
        <p>Join thousands of libraries using LibraNova</p>
        <Link to="/register" className="btn btn-large">Start Free Trial</Link>
      </section>
    </div>
  );
};

export default Home;
