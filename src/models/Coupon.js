const mongoose = require('mongoose');

const CouponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  type: { type: String, enum:['fixed','percent'], default: 'fixed' },
  value: Number,
  expiresAt: Date,
  usageLimit: Number,
  minCartValue: Number,
  used: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Coupon', CouponSchema);
