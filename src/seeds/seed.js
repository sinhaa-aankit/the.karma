require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const { hash } = require('../utils/hash');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecomm_dev';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('connected');
  await User.deleteMany({});
  await Product.deleteMany({});
  const adminPass = await hash('Admin123!');
  const admin = await User.create({ name: 'Admin', email: 'admin@store.test', password: adminPass, role: 'admin' });
  console.log('admin created', admin.email);
  const demoProducts = [];
  for (let i=1;i<=20;i++){
    demoProducts.push({
      title: `Demo Product ${i}`,
      slug: `demo-product-${i}`,
      description: `Demo product ${i} description`,
      price: Math.round(100 + Math.random()*900),
      stock: Math.round(10 + Math.random()*90),
      images: []
    });
  }
  await Product.insertMany(demoProducts);
  console.log('demo products inserted');
  mongoose.disconnect();
  console.log('done');
}

seed().catch(err => { console.error(err); process.exit(1); });
