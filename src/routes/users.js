const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const User = require('../models/User');

// get me
router.get('/me', auth, async (req,res,next) => {
  try {
    res.json(req.user);
  } catch (err) { next(err); }
});

// update profile
router.put('/me', auth, async (req,res,next) => {
  try {
    const { name, addresses } = req.body;
    const user = await User.findById(req.user._id);
    if (name) user.name = name;
    if (addresses) user.addresses = addresses;
    await user.save();
    res.json(user);
  } catch (err) { next(err); }
});

module.exports = router;
