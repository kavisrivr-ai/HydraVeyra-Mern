
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const Activity = require("../models/Activity");
const ChatMessage = require("../models/ChatMessage");

router.use(protect);

// GET WORKSPACE ACTIVITY HISTORY
router.get("/activity", async (req, res, next) => {
  try {
    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    res.json({
      success: true,
      count: activities.length,
      data: activities
    });
  } catch (error) {
    next(error);
  }
});

// GET CHAT HISTORY
router.get("/messages", async (req, res, next) => {
  try {
    const messages = await ChatMessage.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    res.json({
      success: true,
      count: messages.length,
      data: messages.reverse()
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
