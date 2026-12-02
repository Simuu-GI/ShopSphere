
const mongoose = require('mongoose');
const seedInitialData = require('../utils/seeder');
const { activateMemoryEngine } = require('./memoryEngine');

const connectDB = async () => {
  const primaryUri =
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopsphere';

  // Use In-Memory mode only when explicitly requested
  if (
    process.env.USE_IN_MEMORY === 'true' ||
    primaryUri === 'inmemory' ||
    primaryUri === 'memory'
  ) {
    console.log('Activating In-Memory Database Mode...');
    activateMemoryEngine();
    await seedInitialData();
    return;
  }

  try {
    const conn = await mongoose.connect(primaryUri, {
      serverSelectionTimeoutMS: 10000
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Seed initial data into MongoDB
    await seedInitialData();

    console.log('ShopSphere database initialized successfully.');
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message);
    console.error('Please check that MongoDB Community Server is running.');

    process.exit(1);
  }
};

module.exports = connectDB;
