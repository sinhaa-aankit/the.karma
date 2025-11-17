const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// get cart
router.get('/', auth, async (req,res,next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    res.json(cart);
  } catch (err) { next(err); }
});

// add/update item
router.post('/', auth, async (req,res,next) => {
  try {
    const { productId, quantity=1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    const idx = cart.items.findIndex(i => i.product.toString() === productId);
    if (idx > -1) {
      cart.items[idx].quantity = quantity;
      cart.items[idx].priceSnapshot = product.price;
    } else {
      cart.items.push({ product: productId, quantity, priceSnapshot: product.price });
    }
    await cart.save();
    res.json(cart);
  } catch (err) { next(err); }
});

// remove item
router.delete('/:productId', auth, async (req,res,next) => {
  try {
    const { productId } = req.params;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'No cart' });
    cart.items = cart.items.filter(i => i.product.toString() !== productId);
    await cart.save();
    res.json(cart);
  } catch (err) { next(err); }
});

module.exports = router;
