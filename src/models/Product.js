const mongoose = require('mongoose');

const VariantSchema = new mongoose.Schema({
  name: String,
  sku: String,
  price: Number,
  stock: Number
}, { _id: false });

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, index: true },
  description: String,
  price: { type: Number, required: true },
  images: [String],
  sku: String,
  stock: { type: Number, default: 0 },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  variants: [VariantSchema],
  metadata: {}
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
