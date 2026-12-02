const { MongoMemoryServer } = require('mongodb-memory-server');

async function test() {
  console.log('Testing MongoMemoryServer with version 4.4.18...');
  try {
    const mongod = await MongoMemoryServer.create({
      binary: {
        version: '4.4.18'
      }
    });
    console.log('SUCCESS! MongoMemoryServer started at:', mongod.getUri());
    await mongod.stop();
  } catch (err) {
    console.error('FAILED:', err.message);
  }
}

test();
