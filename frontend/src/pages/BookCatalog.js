import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { booksAPI } from '../services/api';
import { toast } from 'react-toastify';
import './BookCatalog.css';

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    format: 'all',
    category: 'all',
    status: 'all'
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12
  });

  useEffect(() => {
    fetchBooks();
  }, [filters, pagination.page]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = {
        page: pagination.page,
        limit: pagination.limit
      };

      if (filters.format !== 'all') params.format = filters.format;
      if (filters.category !== 'all') params.category = filters.category;
      if (filters.status !== 'all') params.status = filters.status;

      const response = await booksAPI.getAll(params);
      setBooks(response.data.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to fetch books');
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchBooks();
      return;
    }

    try {
      setLoading(true);
      const response = await booksAPI.search(searchQuery);
      setBooks(response.data.data);
      setLoading(false);
    } catch (error) {
      toast.error('Search failed');
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
    setPagination({ ...pagination, page: 1 });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'status-available';
      case 'checked-out':
        return 'status-checked-out';
      case 'reserved':
        return 'status-reserved';
      default:
        return '';
    }
  };

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1>Book Catalog</h1>
        <p>Browse our extensive collection of books and resources</p>
      </div>

      <div className="catalog-controls">
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search by title, author, ISBN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        <div className="filters">
          <select name="format" value={filters.format} onChange={handleFilterChange}>
            <option value="all">All Formats</option>
            <option value="physical">Physical Books</option>
            <option value="ebook">E-Books</option>
            <option value="audiobook">Audiobooks</option>
            <option value="multimedia">Multimedia</option>
            <option value="journal">Journals</option>
          </select>

          <select name="category" value={filters.category} onChange={handleFilterChange}>
            <option value="all">All Categories</option>
            <option value="Fiction">Fiction</option>
            <option value="Non-Fiction">Non-Fiction</option>
            <option value="Science">Science</option>
            <option value="History">History</option>
            <option value="Biography">Biography</option>
            <option value="Technology">Technology</option>
            <option value="Arts">Arts</option>
            <option value="Children">Children</option>
          </select>

          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="checked-out">Checked Out</option>
            <option value="reserved">Reserved</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading books...</div>
      ) : (
        <>
          <div className="books-grid">
            {books.length > 0 ? (
              books.map((book) => (
                <Link to={`/books/${book._id}`} key={book._id} className="book-card">
                  <div className="book-cover">
                    {book.coverImage ? (
                      <img src={book.coverImage} alt={book.title} />
                    ) : (
                      <div className="book-placeholder">📖</div>
                    )}
                  </div>
                  <div className="book-info">
                    <h3>{book.title}</h3>
                    <p className="book-author">{book.author}</p>
                    <div className="book-meta">
                      <span className="book-format">{book.format}</span>
                      <span className={`book-status ${getStatusColor(book.status)}`}>
                        {book.status}
                      </span>
                    </div>
                    {book.rating && book.rating.count > 0 && (
                      <div className="book-rating">
                        ⭐ {book.rating.average.toFixed(1)} ({book.rating.count} reviews)
                      </div>
                    )}
                  </div>
                </Link>
              ))
            ) : (
              <div className="no-books">No books found</div>
            )}
          </div>

          <div className="pagination">
            <button
              onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
              disabled={pagination.page === 1}
              className="btn"
            >
              Previous
            </button>
            <span>Page {pagination.page}</span>
            <button
              onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
              disabled={books.length < pagination.limit}
              className="btn"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default BookCatalog;
