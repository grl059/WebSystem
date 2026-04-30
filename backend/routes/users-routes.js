const express = require('express');
const User = require('../models/user');

const router = express.Router();

router.get('/', async (req, res, next) => {
  let users;
  try {
    users = await User.find({}, '-password');
  } catch (err) {
    return res.status(500).json({ message: 'Fetching users failed.' });
  }
  res.json({ users: users.map(user => user.toObject({ getters: true })) });
});

router.post('/signup', async (req, res, next) => {
  const { name, email, password, image } = req.body;

  let existingUser;
  try {
    existingUser = await User.findOne({ email: email });
  } catch (err) {
    return res.status(500).json({ message: 'Signing up failed.' });
  }

  if (existingUser) {
    return res.status(422).json({ message: 'User exists already.' });
  }

  const createdUser = new User({
    name,
    email,
    password,
    image,
    places: []
  });

  try {
    await createdUser.save();
  } catch (err) {
    return res.status(500).json({ message: 'Signing up failed.' });
  }

  res.status(201).json({ user: createdUser.toObject({ getters: true }) });
});

router.post('/login', async (req, res, next) => {
  const { email, password } = req.body;

  let existingUser;
  try {
    existingUser = await User.findOne({ email: email });
  } catch (err) {
    return res.status(500).json({ message: 'Logging in failed.' });
  }

  if (!existingUser || existingUser.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  res.json({ message: 'Logged in!', user: existingUser.toObject({ getters: true }) });
});

module.exports = router;
