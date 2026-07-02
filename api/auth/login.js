const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const connectDB = require('../lib/db');
const User = require('../lib/User');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretcampusoskey';

module.exports = async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    await connectDB();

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

    if (!user.paymentPaid) {
      return res.status(403).json({ success: false, error: 'Payment required', paymentRequired: true, user });
    }
    if (user.status === 'pending') {
      return res.status(403).json({ success: false, error: 'Account pending admin approval', pendingApproval: true, user });
    }

    const payload = { user: { id: user.id, role: user.role } };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
    res.json({ success: true, token, user });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};
