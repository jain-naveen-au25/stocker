const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  dematAccounts: [{
    broker: String,
    apiKey: String,
    apiSecret: String,
    accessToken: String
  }]
});

module.exports = User = mongoose.model('User', UserSchema);