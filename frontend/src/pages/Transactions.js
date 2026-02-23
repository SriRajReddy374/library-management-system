import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { transactionsAPI } from '../services/api';
import { toast } from 'react-toastify';
import "./Dashboard.css";


const Transactions = () => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (user) {
      fetchTransactions();
    }
  }, [user]);

  const fetchTransactions = async () => {
    try {
      const response = await transactionsAPI.getUserTransactions(user._id);
      setTransactions(response.data.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load transactions');
      setLoading(false);
    }
  };

  const handleRenew = async (transactionId) => {
    try {
      await transactionsAPI.renew(transactionId);
      toast.success('Book renewed successfully!');
      fetchTransactions();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to renew book');
    }
  };

  const handlePayFine = async (transactionId) => {
    try {
      await transactionsAPI.payFine(transactionId);
      toast.success('Fine paid successfully!');
      fetchTransactions();
    } catch (error) {
      toast.error('Failed to pay fine');
    }
  };

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'active') return t.status === 'active' || t.status === 'overdue';
    if (filter === 'completed') return t.status === 'completed';
    if (filter === 'overdue') return t.status === 'overdue';
    return true;
  });

  if (loading) return <div className="loading">Loading transactions...</div>;

  return (
    <div className="transactions-page">
      <div className="transactions-container">
        <h1>My Transactions</h1>

        <div className="transactions-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({transactions.length})
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active ({transactions.filter(t => t.status === 'active').length})
          </button>
          <button
            className={`filter-btn ${filter === 'overdue' ? 'active' : ''}`}
            onClick={() => setFilter('overdue')}
          >
            Overdue ({transactions.filter(t => t.status === 'overdue').length})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({transactions.filter(t => t.status === 'completed').length})
          </button>
        </div>

        {filteredTransactions.length > 0 ? (
          <div className="transactions-list">
            {filteredTransactions.map((transaction) => (
              <div key={transaction._id} className="transaction-card">
                <div className="transaction-book-info">
                  <div className="transaction-book-cover">
                    {transaction.book.coverImage ? (
                      <img src={transaction.book.coverImage} alt={transaction.book.title} />
                    ) : (
                      <div className="book-placeholder-sm">📖</div>
                    )}
                  </div>
                  <div className="transaction-details">
                    <h3>{transaction.book.title}</h3>
                    <p className="book-author">{transaction.book.author}</p>
                    <span className="book-format">{transaction.book.format}</span>
                  </div>
                </div>

                <div className="transaction-info">
                  <div className="transaction-dates">
                    <div className="date-item">
                      <span className="date-label">Borrowed:</span>
                      <span className="date-value">
                        {new Date(transaction.borrowDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="date-item">
                      <span className="date-label">Due:</span>
                      <span className={`date-value ${transaction.status === 'overdue' ? 'overdue' : ''}`}>
                        {new Date(transaction.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                    {transaction.returnDate && (
                      <div className="date-item">
                        <span className="date-label">Returned:</span>
                        <span className="date-value">
                          {new Date(transaction.returnDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="transaction-status">
                    <span className={`badge badge-${transaction.status}`}>
                      {transaction.status}
                    </span>
                    {transaction.renewalCount > 0 && (
                      <span className="renewal-count">
                        Renewed {transaction.renewalCount} time(s)
                      </span>
                    )}
                  </div>

                  {transaction.fine && transaction.fine.amount > 0 && (
                    <div className="transaction-fine">
                      <span className="fine-label">Fine:</span>
                      <span className="fine-amount">${transaction.fine.amount}</span>
                      {!transaction.fine.paid && (
                        <button
                          onClick={() => handlePayFine(transaction._id)}
                          className="btn btn-sm btn-danger"
                        >
                          Pay Fine
                        </button>
                      )}
                      {transaction.fine.paid && (
                        <span className="fine-paid">✓ Paid</span>
                      )}
                    </div>
                  )}

                  {transaction.status === 'active' && transaction.renewalCount < 2 && (
                    <button
                      onClick={() => handleRenew(transaction._id)}
                      className="btn btn-primary btn-sm"
                    >
                      Renew ({2 - transaction.renewalCount} left)
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-transactions">
            <p>No transactions found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
