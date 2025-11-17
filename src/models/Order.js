const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  title: String,
  qty: Number,
  price: Number,
  variant: {}
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [OrderItemSchema],
  shippingAddress: {},
  subtotal: Number,
  tax: Number,
  shipping: Number,
  total: Number,
  paymentStatus: { type: String, enum:['pending','paid','failed'], default: 'pending' },
  status: { type: String, enum:['created','processing','shipped','delivered','cancelled'], default: 'created' }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
