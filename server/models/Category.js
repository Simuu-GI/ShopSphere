const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide category name'],
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Please provide category description']
  },
  image: {
    url: { type: String, default: 'https://images.unsplash.com/photo-1542838132-92c53300491e' },
    public_id: { type: String, default: null }
  }
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);
