const express = require('express');
const router = express.Router();
const { auth, admin } = require('../middleware/auth');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Product = require('../models/Product');

// create order from cart
router.post('/', auth, async (req,res,next) => {
  try {
    const { shippingAddress } = req.body;
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length===0) return res.status(400).json({ message: 'Cart empty' });
    let subtotal = 0;
    const items = cart.items.map(i => {
      const price = i.priceSnapshot || i.product.price;
      subtotal += price * i.quantity;
      return { product: i.product._id, title: i.product.title, qty: i.quantity, price, variant: i.variant || {} };
    });
    const tax = 0;
    const shipping = 0;
    const total = subtotal + tax + shipping;
    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      subtotal, tax, shipping, total,
      paymentStatus: 'pending'
    });
    // decrement stock (simple)
    for (const it of items) {
      await Product.findByIdAndUpdate(it.product, { $inc: { stock: -it.qty }});
    }
    // clear cart
    cart.items = [];
    await cart.save();
    res.status(201).json(order);
  } catch (err) { next(err); }
});

// get my orders
router.get('/', auth, async (req,res,next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { next(err); }
});

// admin: list all
router.get('/all', auth, admin, async (req,res,next) => {
  try {
    const orders = await Order.find().populate('user').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) { next(err); }
});

// admin update status
router.put('/:id/status', auth, admin, async (req,res,next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) { next(err); }
});

module.exports = router;
