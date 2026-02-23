import React, { useState } from 'react';
import { booksAPI, transactionsAPI } from '../services/api';
import { toast } from 'react-toastify';
import "./Dashboard.css";


const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('addBook');
  const [bookData, setBookData] = useState({
    title: '',
    author: '',
    isbn: '',
    publisher: '',
    publishYear: '',
    category: 'Fiction',
    format: 'physical',
    language: 'English',
    pages: '',
    totalCopies: 1,
    description: '',
    location: {
      shelf: '',
      section: '',
      floor: ''
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setBookData({
        ...bookData,
        [parent]: {
          ...bookData[parent],
          [child]: value
        }
      });
    } else {
      setBookData({
        ...bookData,
        [name]: value
      });
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await booksAPI.create(bookData);
      toast.success('Book added successfully!');
      setBookData({
        title: '',
        author: '',
        isbn: '',
        publisher: '',
        publishYear: '',
        category: 'Fiction',
        format: 'physical',
        language: 'English',
        pages: '',
        totalCopies: 1,
        description: '',
        location: {
          shelf: '',
          section: '',
          floor: ''
        }
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add book');
    }
  };

  const handleCheckOverdue = async () => {
    try {
      const response = await transactionsAPI.checkOverdue();
      toast.success(`Found ${response.data.count} overdue books`);
    } catch (error) {
      toast.error('Failed to check overdue books');
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1>Admin Panel</h1>

        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'addBook' ? 'active' : ''}`}
            onClick={() => setActiveTab('addBook')}
          >
            Add Book
          </button>
          <button
            className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            Manage System
          </button>
        </div>

        {activeTab === 'addBook' && (
          <div className="admin-content">
            <div className="admin-card">
              <h2>Add New Book</h2>
              <form onSubmit={handleAddBook} className="admin-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={bookData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Author *</label>
                    <input
                      type="text"
                      name="author"
                      value={bookData.author}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>ISBN</label>
                    <input
                      type="text"
                      name="isbn"
                      value={bookData.isbn}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Publisher</label>
                    <input
                      type="text"
                      name="publisher"
                      value={bookData.publisher}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      name="category"
                      value={bookData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="Fiction">Fiction</option>
                      <option value="Non-Fiction">Non-Fiction</option>
                      <option value="Science">Science</option>
                      <option value="History">History</option>
                      <option value="Biography">Biography</option>
                      <option value="Technology">Technology</option>
                      <option value="Arts">Arts</option>
                      <option value="Children">Children</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Format *</label>
                    <select
                      name="format"
                      value={bookData.format}
                      onChange={handleChange}
                      required
                    >
                      <option value="physical">Physical</option>
                      <option value="ebook">E-Book</option>
                      <option value="audiobook">Audiobook</option>
                      <option value="multimedia">Multimedia</option>
                      <option value="journal">Journal</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Publish Year</label>
                    <input
                      type="number"
                      name="publishYear"
                      value={bookData.publishYear}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Pages</label>
                    <input
                      type="number"
                      name="pages"
                      value={bookData.pages}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Total Copies *</label>
                    <input
                      type="number"
                      name="totalCopies"
                      value={bookData.totalCopies}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>
                </div>

                {bookData.format === 'physical' && (
                  <div className="form-row">
                    <div className="form-group">
                      <label>Shelf</label>
                      <input
                        type="text"
                        name="location.shelf"
                        value={bookData.location.shelf}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Section</label>
                      <input
                        type="text"
                        name="location.section"
                        value={bookData.location.section}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Floor</label>
                      <input
                        type="text"
                        name="location.floor"
                        value={bookData.location.floor}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={bookData.description}
                    onChange={handleChange}
                    rows="4"
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-large">
                  Add Book
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="admin-content">
            <div className="admin-card">
              <h2>System Management</h2>
              
              <div className="management-actions">
                <div className="action-item">
                  <h3>Check Overdue Books</h3>
                  <p>Scan all transactions and update overdue status</p>
                  <button onClick={handleCheckOverdue} className="btn btn-warning">
                    Run Overdue Check
                  </button>
                </div>

                <div className="action-item">
                  <h3>System Statistics</h3>
                  <p>View detailed system statistics and reports</p>
                  <button className="btn btn-secondary">View Stats</button>
                </div>

                <div className="action-item">
                  <h3>User Management</h3>
                  <p>Manage user accounts and permissions</p>
                  <button className="btn btn-secondary">Manage Users</button>
                </div>

                <div className="action-item">
                  <h3>Backup Database</h3>
                  <p>Create a backup of the library database</p>
                  <button className="btn btn-secondary">Create Backup</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
