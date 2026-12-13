// server.js - For local development only
// Vercel uses serverless functions in /api folder, so this file is not used in production
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Configure CORS to allow requests from your frontend
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());

// Contact form: same handler as the Vercel function in api/contact.js
const contactHandler = require("./api/contact.js");
app.post("/contact", async (req, res) => {
  await contactHandler(req, res);
});

// AI Chat endpoint - import handler from api/chat.js
const chatHandler = require("./api/chat.js");
app.post("/chat", async (req, res) => {
  await chatHandler(req, res);
});

// For local development only
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
