const mongoose = require('mongoose');
const Datastore = require('nedb');
const User = require('./models/User');

const db = new Datastore();

async function test() {
  console.log('Testing NeDB + Mongoose document instantiation...');

  // Create document
  const rawUser = {
    name: 'Test Admin',
    email: 'admin@shopsphere.com',
    password: 'Admin@123456',
    role: 'admin',
    isVerified: true
  };

  // Instantiate Mongoose model to trigger pre-save password hashing & schema defaults
  const mongooseUser = new User(rawUser);

  // Hash password by manually running pre('save') or bcrypt
  const bcrypt = require('bcryptjs');
  const salt = await bcrypt.genSalt(10);
  mongooseUser.password = await bcrypt.hash(mongooseUser.password, salt);

  const docToInsert = mongooseUser.toObject();
  
  // Save to NeDB
  db.insert(docToInsert, async (err, newDoc) => {
    if (err) return console.error('NeDB insert error:', err);
    console.log('Inserted into NeDB:', newDoc.email, 'hashed pwd:', newDoc.password.substring(0, 15) + '...');

    // Query from NeDB
    db.findOne({ email: 'admin@shopsphere.com' }, async (err, found) => {
      if (err) return console.error('NeDB findOne error:', err);
      
      // Hydrate into Mongoose model
      const userDoc = new User(found);
      
      // Test comparePassword method
      const isMatch = await userDoc.comparePassword('Admin@123456');
      console.log('Password match check for Admin@123456:', isMatch);

      const isBadMatch = await userDoc.comparePassword('WrongPassword');
      console.log('Password match check for WrongPassword:', isBadMatch);
    });
  });
}

test();
