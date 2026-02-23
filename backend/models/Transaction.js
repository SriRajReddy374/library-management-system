const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  transactionType: {
    type: String,
    enum: ['borrow', 'return', 'reserve', 'renew', 'cancel'],
    required: true
  },
  borrowDate: {
    type: Date,
    default: Date.now
  },
  dueDate: {
    type: Date
  },
  returnDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'overdue', 'cancelled'],
    default: 'active'
  },
  fine: {
    amount: {
      type: Number,
      default: 0
    },
    paid: {
      type: Boolean,
      default: false
    },
    paidDate: Date
  },
  renewalCount: {
    type: Number,
    default: 0
  },
  notes: {
    type: String
  },
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate fine for overdue books
transactionSchema.methods.calculateFine = function() {
  if (this.status === 'overdue' && this.dueDate) {
    const today = new Date();
    const dueDate = new Date(this.dueDate);
    const daysOverdue = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
    
    if (daysOverdue > 0) {
      this.fine.amount = daysOverdue * 1; // $1 per day
    }
  }
  return this.fine.amount;
};

module.exports = mongoose.model('Transaction', transactionSchema);
