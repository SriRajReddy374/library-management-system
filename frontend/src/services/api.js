import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Configure axios
axios.defaults.baseURL = API_URL;

const token = localStorage.getItem('token');
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Books API
export const booksAPI = {
  getAll: (params) => axios.get('/books', { params }),
  getOne: (id) => axios.get(`/books/${id}`),
  create: (data) => axios.post('/books', data),
  update: (id, data) => axios.put(`/books/${id}`, data),
  delete: (id) => axios.delete(`/books/${id}`),
  search: (query) => axios.get(`/books/search/${query}`),
  addReview: (id, data) => axios.post(`/books/${id}/reviews`, data)
};

// Transactions API
export const transactionsAPI = {
  borrow: (bookId) => axios.post('/transactions/borrow', { bookId }),
  return: (transactionId) => axios.post('/transactions/return', { transactionId }),
  renew: (transactionId) => axios.post('/transactions/renew', { transactionId }),
  payFine: (transactionId) => axios.post('/transactions/pay-fine', { transactionId }),
  getUserTransactions: (userId) => axios.get(`/transactions/user/${userId}`),
  getAll: (params) => axios.get('/transactions', { params }),
  checkOverdue: () => axios.get('/transactions/check-overdue')
};

// Analytics API
export const analyticsAPI = {
  getDashboard: () => axios.get('/analytics/dashboard'),
  getUserStats: (userId) => axios.get(`/analytics/user-stats/${userId}`),
  getCollection: () => axios.get('/analytics/collection')
};

// Auth API
export const authAPI = {
  login: (email, password) => axios.post('/auth/login', { email, password }),
  register: (userData) => axios.post('/auth/register', userData),
  getMe: () => axios.get('/auth/me'),
  updateDetails: (data) => axios.put('/auth/updatedetails', data),
  updatePassword: (data) => axios.put('/auth/updatepassword', data)
};

export default {
  books: booksAPI,
  transactions: transactionsAPI,
  analytics: analyticsAPI,
  auth: authAPI
};
