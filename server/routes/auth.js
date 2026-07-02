const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretcampusoskey';

// Register User
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, schoolName } = req.body;
    
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, error: 'Email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role || 'student',
      schoolName,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff&size=128`,
    });

    await user.save();
    
    // We do not sign a token here because users are pending approval
    res.json({ success: true, message: 'Registration successful. Pending admin approval.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Login User
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ success: false, error: 'User not found' });
    }

    if (user.role !== role) {
      return res.status(403).json({ success: false, error: `Access Denied: This account is registered as a ${user.role}, not a ${role}.` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: 'Invalid credentials' });
    }

    // Role-specific checks
    if (!user.paymentPaid) {
      return res.status(403).json({ success: false, error: 'Payment required', paymentRequired: true, user });
    }
    if (user.status === 'pending') {
      return res.status(403).json({ success: false, error: 'Account pending admin approval', pendingApproval: true, user });
    }

    const payload = { user: { id: user.id, role: user.role } };
    jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' }, (err, token) => {
      if (err) throw err;
      res.json({ success: true, token, user });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Admin: Get all users
router.get('/users', async (req, res) => {
  try {
    // In a real app, verify admin token here
    const users = await User.find().select('-password');
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Admin: Approve user
router.put('/approve/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    
    user.status = 'approved';
    user.paymentPaid = true;
    await user.save();
    
    res.json({ success: true, message: 'User approved' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Clear all users (Danger zone)
router.delete('/users/clear-all', async (req, res) => {
  try {
    await User.deleteMany({});
    res.json({ success: true, message: 'All users deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Clear students only
router.delete('/users/clear-students', async (req, res) => {
  try {
    await User.deleteMany({ role: 'student' });
    res.json({ success: true, message: 'All students deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Reset Password
router.post('/reset-password', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, error: 'No account found with this email.' });
    }
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    await user.save();
    res.json({ success: true, message: 'Password reset successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

module.exports = router;
