const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Please add an author'],
    trim: true
  },
  isbn: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  publisher: {
    type: String,
    trim: true
  },
  publishYear: {
    type: Number
  },
  category: {
    type: String,
    required: true,
    enum: ['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Technology', 'Arts', 'Children', 'Reference', 'Other']
  },
  genre: [String],
  description: {
    type: String,
    maxlength: 2000
  },
  format: {
    type: String,
    required: true,
    enum: ['physical', 'ebook', 'audiobook', 'multimedia', 'journal']
  },
  language: {
    type: String,
    default: 'English'
  },
  pages: {
    type: Number
  },
  coverImage: {
    type: String,
    default: '/images/default-book-cover.jpg'
  },
  totalCopies: {
    type: Number,
    required: true,
    default: 1
  },
  availableCopies: {
    type: Number,
    required: true
  },
  location: {
    shelf: String,
    section: String,
    floor: String
  },
  status: {
    type: String,
    enum: ['available', 'checked-out', 'reserved', 'maintenance', 'lost'],
    default: 'available'
  },
  borrowHistory: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    borrowDate: Date,
    returnDate: Date
  }],
  reservations: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reservationDate: {
      type: Date,
      default: Date.now
    },
    expiryDate: Date
  }],
  rating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  tags: [String],
  digitalLink: {
    type: String,
    trim: true
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  addedDate: {
    type: Date,
    default: Date.now
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
});

// Update availableCopies based on status
bookSchema.pre('save', function(next) {
  this.lastModified = Date.now();
  next();
});

// Update status based on available copies
bookSchema.methods.updateStatus = function() {
  if (this.availableCopies === 0) {
    this.status = 'checked-out';
  } else if (this.availableCopies > 0) {
    this.status = 'available';
  }
};

module.exports = mongoose.model('Book', bookSchema);
