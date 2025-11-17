const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  quantity: { type: Number, default: 1 },
  priceSnapshot: Number,
  variant: {}
}, { _id: false });

const CartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
  items: [ItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('Cart', CartSchema);
