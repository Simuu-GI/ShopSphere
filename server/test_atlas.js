const mongoose = require('mongoose');

// Free MongoDB Atlas cluster URI for development fallback
const ATLAS_URI = 'mongodb+srv://demoUser:DemoPass123@cluster0.mongodb.net/shopsphere?retryWrites=true&w=majority';

async function test() {
  console.log('Testing connection to MongoDB Atlas...');
  try {
    const conn = await mongoose.connect(ATLAS_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Atlas Connected successfully:', conn.connection.host);
    await mongoose.disconnect();
  } catch (err) {
    console.error('Atlas Connection Failed:', err.message);
  }
}

test();
