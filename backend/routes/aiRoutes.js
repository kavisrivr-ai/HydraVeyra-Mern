
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { aiRateLimit } = require("../middleware/aiRateLimit");

const {
  summarizeTask,
  askAI
} = require("../controllers/aiController");

// Existing OpenAI task summarization
router.post(
  "/summarize-task",
  protect,
  aiRateLimit,
  summarizeTask
);

// New Gemini chatbot endpoint
router.post(
  "/ask",
  protect,
  aiRateLimit,
  askAI
);

module.exports = router;
