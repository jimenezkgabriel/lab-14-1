const express = require('express');
const User = require('../models/User.js');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/users/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const newUser = new User({ username, email, password });
        await newUser.save();
        const { password: _, ...userWithoutPassword } = newUser.toObject();
        res.status(201).json({ message: 'User registered successfully', newUser: userWithoutPassword });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

router.post('/users/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const isPasswordValid = await user.isCorrectPassword(password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        let token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET);
        const { password: _, ...userWithoutPassword } = user.toObject();
        res.status(200).json({ message: 'Login successful', user: userWithoutPassword, token });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;