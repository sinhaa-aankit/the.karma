const mongoose = require('mongoose');

const AddressSchema = new mongoose.Schema({
  label: String,
  line1: String,
  line2: String,
  city: String,
  state: String,
  country: String,
  postalCode: String,
  phone: String,
  default: { type: Boolean, default: false }
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum:['user','admin'], default: 'user' },
  addresses: [AddressSchema]
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
