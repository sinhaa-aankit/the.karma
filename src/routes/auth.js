const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { hash, compare } = require('../utils/hash');
const { generateAccessToken } = require('../utils/jwt');

// register
router.post('/register', async (req,res,next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email taken' });
    const passwordHash = await hash(password);
    const user = await User.create({ name, email, password: passwordHash });
    const token = generateAccessToken(user);
    res.json({ user: { id: user._id, email: user.email, name: user.name }, token });
  } catch (err) { next(err); }
});

// login
router.post('/login', async (req,res,next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = generateAccessToken(user);
    res.json({ user: { id: user._id, email: user.email, name: user.name, role: user.role }, token });
  } catch (err) { next(err); }
});

module.exports = router;
