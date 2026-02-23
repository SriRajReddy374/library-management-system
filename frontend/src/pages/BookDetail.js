import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { booksAPI, transactionsAPI } from '../services/api';
import { toast } from 'react-toastify';
import "./BookCatalog.css";



const BookDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await booksAPI.getOne(id);
      setBook(response.data.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load book details');
      setLoading(false);
    }
  };

  const handleBorrow = async () => {
    if (!user) {
      toast.error('Please login to borrow books');
      navigate('/login');
      return;
    }

    try {
      await transactionsAPI.borrow(id);
      toast.success('Book borrowed successfully!');
      fetchBook();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to borrow book');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to add review');
      navigate('/login');
      return;
    }

    try {
      await booksAPI.addReview(id, review);
      toast.success('Review added successfully!');
      setReview({ rating: 5, comment: '' });
      fetchBook();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!book) return <div className="loading">Book not found</div>;

  return (
    <div className="book-detail-page">
      <div className="book-detail-container">
        <div className="book-detail-header">
          <div className="book-cover-large">
            {book.coverImage ? (
              <img src={book.coverImage} alt={book.title} />
            ) : (
              <div className="book-placeholder-large">📖</div>
            )}
          </div>
          
          <div className="book-main-info">
            <h1>{book.title}</h1>
            <h2 className="book-author">by {book.author}</h2>
            
            <div className="book-meta-info">
              <span className="badge badge-format">{book.format}</span>
              <span className={`badge badge-${book.status}`}>{book.status}</span>
              {book.rating && book.rating.count > 0 && (
                <span className="book-rating-display">
                  ⭐ {book.rating.average.toFixed(1)} ({book.rating.count} reviews)
                </span>
              )}
            </div>

            <div className="book-availability">
              <p><strong>Available Copies:</strong> {book.availableCopies} / {book.totalCopies}</p>
              {book.location && book.format === 'physical' && (
                <p><strong>Location:</strong> {book.location.section} - {book.location.shelf} (Floor {book.location.floor})</p>
              )}
            </div>

            {book.status === 'available' && book.availableCopies > 0 && (
              <button onClick={handleBorrow} className="btn btn-primary btn-large">
                Borrow This Book
              </button>
            )}
          </div>
        </div>

        <div className="book-detail-content">
          <div className="book-section">
            <h3>About This Book</h3>
            <p>{book.description || 'No description available.'}</p>
          </div>

          <div className="book-info-grid">
            <div className="info-item">
              <span className="info-label">ISBN:</span>
              <span className="info-value">{book.isbn || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Publisher:</span>
              <span className="info-value">{book.publisher || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Published:</span>
              <span className="info-value">{book.publishYear || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Pages:</span>
              <span className="info-value">{book.pages || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Language:</span>
              <span className="info-value">{book.language || 'English'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Category:</span>
              <span className="info-value">{book.category}</span>
            </div>
          </div>

          {book.genre && book.genre.length > 0 && (
            <div className="book-section">
              <h3>Genres</h3>
              <div className="genre-tags">
                {book.genre.map((g, index) => (
                  <span key={index} className="genre-tag">{g}</span>
                ))}
              </div>
            </div>
          )}

          {book.tags && book.tags.length > 0 && (
            <div className="book-section">
              <h3>Tags</h3>
              <div className="genre-tags">
                {book.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          )}

          <div className="book-section">
            <h3>Reviews ({book.reviews?.length || 0})</h3>
            
            {user && (
              <form onSubmit={handleReviewSubmit} className="review-form">
                <h4>Add Your Review</h4>
                <div className="rating-input">
                  <label>Rating:</label>
                  <select
                    value={review.rating}
                    onChange={(e) => setReview({ ...review, rating: e.target.value })}
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5 stars)</option>
                    <option value="4">⭐⭐⭐⭐ (4 stars)</option>
                    <option value="3">⭐⭐⭐ (3 stars)</option>
                    <option value="2">⭐⭐ (2 stars)</option>
                    <option value="1">⭐ (1 star)</option>
                  </select>
                </div>
                <textarea
                  placeholder="Write your review..."
                  value={review.comment}
                  onChange={(e) => setReview({ ...review, comment: e.target.value })}
                  required
                />
                <button type="submit" className="btn btn-primary">Submit Review</button>
              </form>
            )}

            <div className="reviews-list">
              {book.reviews && book.reviews.length > 0 ? (
                book.reviews.map((rev, index) => (
                  <div key={index} className="review-item">
                    <div className="review-header">
                      <strong>{rev.user?.name || 'Anonymous'}</strong>
                      <span className="review-rating">
                        {'⭐'.repeat(rev.rating)}
                      </span>
                    </div>
                    <p className="review-comment">{rev.comment}</p>
                    <span className="review-date">
                      {new Date(rev.date).toLocaleDateString()}
                    </span>
                  </div>
                ))
              ) : (
                <p>No reviews yet. Be the first to review!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
