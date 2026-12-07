
const express = require("express");
const router = express.Router();

const {
  protect
} = require("../middleware/authMiddleware");

const {
  aiRateLimit
} = require("../middleware/aiRateLimit");

const {
  summarizeTask
} = require("../controllers/aiController");

router.post(
  "/summarize-task",
  protect,
  aiRateLimit,
  summarizeTask
);

module.exports = router;
