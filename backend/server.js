// server.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app.js';


dotenv.config({ path: '../.env' });

const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/gestion-stock';

mongoose.connect(MONGO_URL)
  .then(() => {
    console.log("CONNECTED TO MONGO");
    app.listen(PORT, () => {
      console.log(`http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });