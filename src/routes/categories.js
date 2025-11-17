const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { auth, admin } = require('../middleware/auth');

// list
router.get('/', async (req,res,next) => {
  try {
    const cats = await Category.find();
    res.json(cats);
  } catch (err) { next(err); }
});

// create
router.post('/', auth, admin, async (req,res,next) => {
  try {
    const c = await Category.create(req.body);
    res.status(201).json(c);
  } catch (err) { next(err); }
});

module.exports = router;
