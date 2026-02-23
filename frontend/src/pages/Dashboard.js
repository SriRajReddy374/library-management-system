import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { analyticsAPI, transactionsAPI } from '../services/api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch user statistics
      const statsRes = await analyticsAPI.getUserStats(user._id);
      setStats(statsRes.data.data);

      // Fetch user transactions
      const transRes = await transactionsAPI.getUserTransactions(user._id);
      setTransactions(transRes.data.data);

      setLoading(false);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      setLoading(false);
    }
  };

  const handleRenew = async (transactionId) => {
    try {
      await transactionsAPI.renew(transactionId);
      toast.success('Book renewed successfully!');
      fetchDashboardData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to renew book');
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const activeTransactions = transactions.filter(t => 
    t.status === 'active' || t.status === 'overdue'
  );

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome back, {user.name}! 👋</h1>
        <p>Membership ID: {user.membershipId}</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <div className="stat-value">{stats?.overview.totalBorrowed || 0}</div>
            <div className="stat-label">Total Borrowed</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📖</div>
          <div className="stat-content">
            <div className="stat-value">{stats?.overview.currentlyBorrowed || 0}</div>
            <div className="stat-label">Currently Borrowed</div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⏰</div>
          <div className="stat-content">
            <div className="stat-value">{stats?.overview.overdueCount || 0}</div>
            <div className="stat-label">Overdue Books</div>
          </div>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <div className="stat-value">${stats?.overview.totalFines || 0}</div>
            <div className="stat-label">Pending Fines</div>
          </div>
        </div>
      </div>

      {/* Currently Borrowed Books */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Currently Borrowed Books</h2>
          <Link to="/transactions" className="btn btn-secondary">View All</Link>
        </div>

        {activeTransactions.length > 0 ? (
          <div className="borrowed-books">
            {activeTransactions.slice(0, 4).map((transaction) => (
              <div key={transaction._id} className="borrowed-book-card">
                <div className="book-image">
                  {transaction.book.coverImage ? (
                    <img src={transaction.book.coverImage} alt={transaction.book.title} />
                  ) : (
                    <div className="book-placeholder">📖</div>
                  )}
                </div>
                <div className="book-details">
                  <h3>{transaction.book.title}</h3>
                  <p className="book-author">{transaction.book.author}</p>
                  <div className="book-dates">
                    <span>Borrowed: {new Date(transaction.borrowDate).toLocaleDateString()}</span>
                    <span className={transaction.status === 'overdue' ? 'overdue' : ''}>
                      Due: {new Date(transaction.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="book-status">
                    <span className={`badge badge-${transaction.status === 'overdue' ? 'danger' : 'warning'}`}>
                      {transaction.status}
                    </span>
                    {transaction.renewalCount < 2 && transaction.status === 'active' && (
                      <button 
                        onClick={() => handleRenew(transaction._id)} 
                        className="btn btn-sm btn-primary"
                      >
                        Renew ({2 - transaction.renewalCount} left)
                      </button>
                    )}
                  </div>
                  {transaction.fine && transaction.fine.amount > 0 && (
                    <div className="fine-alert">
                      Fine: ${transaction.fine.amount}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>You don't have any books borrowed currently.</p>
            <Link to="/catalog" className="btn btn-primary">Browse Catalog</Link>
          </div>
        )}
      </div>

      {/* Reading History */}
      {stats?.readingHistory && stats.readingHistory.length > 0 && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Reading History</h2>
          </div>
          <div className="reading-history">
            {stats.readingHistory.slice(0, 6).map((item) => (
              <Link 
                to={`/books/${item.book._id}`} 
                key={item._id} 
                className="history-item"
              >
                <div className="history-cover">
                  {item.book.coverImage ? (
                    <img src={item.book.coverImage} alt={item.book.title} />
                  ) : (
                    <div className="book-placeholder-sm">📖</div>
                  )}
                </div>
                <div className="history-details">
                  <h4>{item.book.title}</h4>
                  <p>{item.book.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Favorite Categories */}
      {stats?.favoriteCategories && stats.favoriteCategories.length > 0 && (
        <div className="dashboard-section">
          <h2>Your Favorite Categories</h2>
          <div className="categories-chart">
            {stats.favoriteCategories.map((cat) => (
              <div key={cat._id} className="category-bar">
                <span className="category-name">{cat._id}</span>
                <div className="category-progress">
                  <div 
                    className="category-fill" 
                    style={{ width: `${(cat.count / stats.favoriteCategories[0].count) * 100}%` }}
                  ></div>
                </div>
                <span className="category-count">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <Link to="/catalog" className="action-card">
            <span className="action-icon">🔍</span>
            <h3>Browse Catalog</h3>
            <p>Discover new books</p>
          </Link>
          <Link to="/transactions" className="action-card">
            <span className="action-icon">📋</span>
            <h3>My Transactions</h3>
            <p>View borrowing history</p>
          </Link>
          <Link to="/profile" className="action-card">
            <span className="action-icon">⚙️</span>
            <h3>Settings</h3>
            <p>Manage your account</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
