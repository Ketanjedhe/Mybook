// models/Book.js
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  price: Number,
  condition: String,
  image: String, // image URL
  description: String,
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  message: String, // Seller's message
  reviews: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      name: String,
      rating: { type: Number, min: 1, max: 5 },
      comment: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
  createdAt: { type: Date, default: Date.now },
  address: String // <-- add this line
});

module.exports = mongoose.model('Book', bookSchema);
