import mongoose from 'mongoose'

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  originalPrice: {
    type: Number,
  },
  category: {
  type: String,
  enum: [
    'Eucalyptus Honey',
    'Lychee Honey',
    'Sunflower Honey',
    'Rapeseed Honey'
  ],
  required: true
},

  image: {
    type: String,
    required: true,
  },
  images: [{
    type: String,
  }],
  inStock: {
    type: Boolean,
    default: true,
  },
  stock: {
    type: Number,
    default: 0,
  },
  weight: {
    type: String, // e.g., "500g", "1kg"
  },
  featured: {
    type: Boolean,
    default: false,
  },
  rating: {
    type: Number,
    default: 0,
  },
  reviews: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.models.Product || mongoose.model('Product', ProductSchema)