const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
  color: { type: String, trim: true },
  size: { type: String, trim: true },
  sku: { type: String, trim: true },
  stock: { type: Number, required: true, min: 0, default: 0 },
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    text: true // For full-text search
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    text: true
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: 0,
    index: true // For price filtering
  },
  discountPrice: {
    type: Number,
    min: 0,
    default: 0
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    index: true
  },
  brand: {
    type: String,
    trim: true
  },
  images: [{
    url: String,
    altText: String
  }],
  variants: [variantSchema],
  averageRating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating must not exceed 5'],
    default: 0
  },
  numOfReviews: {
    type: Number,
    default: 0
  },
  totalStock: {
    type: Number,
    required: true,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

productSchema.pre('save', function(next) {
  if (this.variants && this.variants.length > 0) {
    this.totalStock = this.variants.reduce((acc, variant) => acc + variant.stock, 0);
  }
  next();
});

// Explicitly define a robust compound text index for the search engine
productSchema.index({ 
  name: 'text', 
  description: 'text', 
  category: 'text' 
}, {
  weights: {
    name: 10,
    category: 5,
    description: 1
  },
  name: "TextSearchIndex"
});

module.exports = mongoose.model('Product', productSchema);
