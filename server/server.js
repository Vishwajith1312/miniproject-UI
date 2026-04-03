import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB Database Connected Successfully'))
  .catch(err => console.error('❌ Failed to connect to MongoDB', err));

// Test Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'NutriSnap Backend is Live!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server spinning proudly on http://localhost:${PORT}`);
});
