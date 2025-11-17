const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, admin } = require('../middleware/auth');
const mongoose = require('mongoose');

// list with simple pagination & filter
router.get('/', async (req,res,next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 12);
    const q = req.query.q ? { $text: { $search: req.query.q } } : {};
    const products = await Product.find(q).skip((page-1)*limit).limit(limit);
    res.json({ page, limit, data: products });
  } catch (err) { next(err); }
});

router.get('/:id', async (req,res,next) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid id' });
    const p = await Product.findById(id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
  } catch (err) { next(err); }
});

// admin create
router.post('/', auth, admin, async (req,res,next) => {
  try {
    const data = req.body;
    const p = await Product.create(data);
    res.status(201).json(p);
  } catch (err) { next(err); }
});

// admin update
router.put('/:id', auth, admin, async (req,res,next) => {
  try {
    const id = req.params.id;
    const p = await Product.findByIdAndUpdate(id, req.body, { new: true });
    res.json(p);
  } catch (err) { next(err); }
});

// admin delete
router.delete('/:id', auth, admin, async (req,res,next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) { next(err); }
});

module.exports = router;
