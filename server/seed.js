const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/campusos';

const seedUsers = [
  {
    name: 'Admin User',
    email: 'admin@campus.edu',
    password: 'Admin@123',
    role: 'admin',
    status: 'approved',
    paymentPaid: true,
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=ef4444&color=fff&size=128',
  },
  {
    name: 'Faculty User',
    email: 'faculty@campus.edu',
    password: 'Faculty@123',
    role: 'faculty',
    status: 'approved',
    paymentPaid: true,
    avatar: 'https://ui-avatars.com/api/?name=Faculty+User&background=8b5cf6&color=fff&size=128',
  },
  {
    name: 'Student User',
    email: 'student@campus.edu',
    password: 'Student@123',
    role: 'student',
    status: 'approved',
    paymentPaid: true,
    avatar: 'https://ui-avatars.com/api/?name=Student+User&background=06b6d4&color=fff&size=128',
  },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('MongoDB connected');

  for (const u of seedUsers) {
    const exists = await User.findOne({ email: u.email });
    if (exists) {
      console.log(`⚠️  ${u.role} (${u.email}) already exists — skipping.`);
      continue;
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(u.password, salt);
    await User.create({ ...u, password: hashedPassword });
    console.log(`✅  Created ${u.role}: ${u.email} / ${u.password}`);
  }

  console.log('\n✅ Seeding complete!\n');
  console.log('─────────────────────────────────────');
  console.log('  Admin    → admin@campus.edu   / Admin@123');
  console.log('  Faculty  → faculty@campus.edu / Faculty@123');
  console.log('  Student  → student@campus.edu / Student@123');
  console.log('─────────────────────────────────────');
  mongoose.disconnect();
}

seed().catch(err => { console.error(err); mongoose.disconnect(); });
