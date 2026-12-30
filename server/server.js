require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');
const { ensureSeedData } = require('./utils/seedData');

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await connectDB();
    await ensureSeedData();

    app.listen(PORT, () => {
      console.log(`[WINNYS API] Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[WINNYS API] Fatal startup error:', err.message);
    process.exit(1);
  }
}

start();
