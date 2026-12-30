require('dotenv').config();
const { connectDB, disconnectDB } = require('../config/db');
const { ensureSeedData } = require('./seedData');

async function run() {
  try {
    await connectDB();
    await ensureSeedData({ force: true });
    console.log('[SEED] Database seeding completed successfully.');
  } catch (err) {
    console.error('[SEED] Failed:', err.message);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

run();
