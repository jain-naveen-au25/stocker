const mongoose = require('mongoose');

const DematAccountSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  broker: {
    type: String,
    required: true,
    enum: ['Zerodha', 'Upstox', 'Angel One', 'Shoonya', 'Others']
  },
  accountId: {
    type: String,
    required: true
  },
  apiKey: {
    type: String,
    required: false
  },
  apiSecret: {
    type: String,
    required: false
  },
  accessToken: {
    type: String,
    required: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = DematAccount = mongoose.model('DematAccount', DematAccountSchema);
