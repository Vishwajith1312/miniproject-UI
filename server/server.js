import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';
import OpenAI from 'openai';
import Meal from './models/Meal.js';
import User from './models/User.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware (Need high size limit for base64 strings)
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Database Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB Database Connected Successfully'))
  .catch(err => console.error('❌ Failed to connect to MongoDB', err));

// Test Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'NutriSnap Backend is Live!' });
});

// Database API Routing Layer
// GET - Retrieve all user's historical queries
app.get('/api/meals', async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) return res.status(400).json({ error: "Missing identity email" });
    
    // Sort queries pushing newest logs forward
    const userMeals = await Meal.find({ userEmail: email }).sort({ timestamp: -1 });
    res.status(200).json(userMeals);
  } catch (err) {
    console.error("GET DB Error:", err);
    res.status(500).json({ error: "Cloud Fetch Error" });
  }
});

// POST - Push a new tracked visual capture
app.post('/api/meals', async (req, res) => {
  try {
    const mealPayload = new Meal(req.body);
    const savedLog = await mealPayload.save();
    res.status(201).json(savedLog);
  } catch (err) {
    console.error("POST DB Error:", err);
    res.status(500).json({ error: "Cloud Save Error" });
  }
});

// DELETE - Safely destruct history block
app.delete('/api/meals/:id', async (req, res) => {
  try {
    await Meal.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error("DELETE DB Error:", err);
    res.status(500).json({ error: "Destructive Pipeline Failed" });
  }
});

// User Settings API Routing Layer
// GET - Retrieve specific user's daily goals and settings
app.get('/api/user/settings', async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) return res.status(400).json({ error: "Missing identity email" });
    
    // Find settings for the user, or create default if not exists
    let settings = await User.findOne({ email });
    if (!settings) {
      settings = new User({ email });
      await settings.save();
    }
    res.status(200).json(settings);
  } catch (err) {
    console.error("GET User Settings Error:", err);
    res.status(500).json({ error: "User fetch failed" });
  }
});

// POST - Update or create user personal nutritional profile
app.post('/api/user/settings', async (req, res) => {
  try {
    const { email, dailyCalorieGoal, proteinGoal, carbsGoal, fatGoal } = req.body;
    if (!email) return res.status(400).json({ error: "Missing identity email" });
    
    const settings = await User.findOneAndUpdate(
      { email },
      { dailyCalorieGoal, proteinGoal, carbsGoal, fatGoal },
      { new: true, upsert: true }
    );
    res.status(200).json(settings);
  } catch (err) {
    console.error("POST User Settings Error:", err);
    res.status(500).json({ error: "Saving profile failed" });
  }
});

// AI Vision Endpoint
app.post('/api/scan', async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Missing base64 image data" });

    // Enforce prompt engineering targeting strict JSON format
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are NutriSnap, a food classifying AI. You must return RAW JSON containing EXACTLY these keys: { name: string, calories: number, protein: number, carbs: number, fat: number, confidence: number (0-1) }. Do NOT use markdown code blocks. Guess the macros for whatever food is heavily featured in the image."
        },
        {
          role: "user",
          content: [
            { type: "text", text: "Identify the macros in this image." },
            { type: "image_url", image_url: { url: image } }
          ]
        }
      ],
      max_tokens: 300,
    });

    const parsedMacros = JSON.parse(response.choices[0].message.content);
    res.status(200).json(parsedMacros);

  } catch (error) {
    console.error("OpenAI API Failure:", error);
    res.status(500).json({ error: "AI Processing Failed" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server spinning proudly on http://localhost:${PORT}`);
});
