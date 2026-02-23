import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import { toast } from 'react-toastify';
import "./Dashboard.css";


const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await analyticsAPI.getDashboard();
      setAnalytics(response.data.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load analytics');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (!analytics) return <div className="loading">No data available</div>;

  return (
    <div className="analytics-page">
      <div className="analytics-container">
        <h1>Analytics Dashboard</h1>

        <div className="analytics-grid">
          <div className="analytics-card">
            <div className="card-icon">📚</div>
            <div className="card-content">
              <h3>{analytics.overview.totalBooks}</h3>
              <p>Total Books</p>
            </div>
          </div>

          <div className="analytics-card">
            <div className="card-icon">👥</div>
            <div className="card-content">
              <h3>{analytics.overview.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>

          <div className="analytics-card">
            <div className="card-icon">📖</div>
            <div className="card-content">
              <h3>{analytics.overview.activeBorrowings}</h3>
              <p>Active Borrowings</p>
            </div>
          </div>

          <div className="analytics-card warning">
            <div className="card-icon">⏰</div>
            <div className="card-content">
              <h3>{analytics.overview.overdueBooks}</h3>
              <p>Overdue Books</p>
            </div>
          </div>

          <div className="analytics-card success">
            <div className="card-icon">✓</div>
            <div className="card-content">
              <h3>{analytics.overview.availableBooks}</h3>
              <p>Available Books</p>
            </div>
          </div>

          <div className="analytics-card">
            <div className="card-icon">💰</div>
            <div className="card-content">
              <h3>${analytics.overview.finesCollected || 0}</h3>
              <p>Fines Collected</p>
            </div>
          </div>
        </div>

        <div className="analytics-section">
          <h2>Format Distribution</h2>
          <div className="distribution-grid">
            {analytics.formatDistribution?.map((format) => (
              <div key={format._id} className="distribution-item">
                <div className="distribution-bar">
                  <div
                    className="distribution-fill"
                    style={{
                      width: `${(format.count / analytics.overview.totalBooks) * 100}%`
                    }}
                  ></div>
                </div>
                <div className="distribution-label">
                  <span>{format._id}</span>
                  <span>{format.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-section">
          <h2>Top Categories</h2>
          <div className="categories-chart">
            {analytics.categoryDistribution?.slice(0, 5).map((category) => (
              <div key={category._id} className="category-bar">
                <span className="category-name">{category._id}</span>
                <div className="category-progress">
                  <div
                    className="category-fill"
                    style={{
                      width: `${(category.count / analytics.categoryDistribution[0].count) * 100}%`
                    }}
                  ></div>
                </div>
                <span className="category-count">{category.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-section">
          <h2>Most Borrowed Books</h2>
          <div className="most-borrowed-grid">
            {analytics.mostBorrowed?.map((item) => (
              <div key={item._id} className="borrowed-book-item">
                <div className="book-rank">{analytics.mostBorrowed.indexOf(item) + 1}</div>
                <div className="book-info">
                  <h4>{item.title}</h4>
                  <p>{item.author}</p>
                  <span className="borrow-count">{item.count} borrows</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-section">
          <h2>Recent Transactions</h2>
          <div className="recent-transactions">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Book</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {analytics.recentTransactions?.map((trans) => (
                  <tr key={trans._id}>
                    <td>{trans.user?.name}</td>
                    <td>{trans.book?.title}</td>
                    <td>{trans.transactionType}</td>
                    <td>{new Date(trans.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge badge-${trans.status}`}>
                        {trans.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
