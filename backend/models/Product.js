const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  partNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true,
    minlength: 3
  },
  category: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  brand: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  vehicleCompatibility: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  price: {
    type: Number,
    required: true,
    min: 1
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  minStock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  location: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  supplier: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
