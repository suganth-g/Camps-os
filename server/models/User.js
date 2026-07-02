const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Ideally this should be hashed using bcrypt, but for simplicity we'll hash it before saving
  role: { type: String, enum: ['student', 'faculty', 'admin'], default: 'student' },
  status: { type: String, enum: ['pending', 'approved', 'suspended'], default: 'pending' },
  paymentPaid: { type: Boolean, default: false },
  avatar: { type: String },
  schoolName: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// Include virtual `id` in JSON output so frontend can use `user.id`
userSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
