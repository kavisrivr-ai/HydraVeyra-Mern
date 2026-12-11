
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createSample,
  getSamples,
  updateSample,
  deleteSample
} = require("../controllers/waterSampleController");

// Require login for all water sample routes
router.use(protect);

router.post("/", createSample);
router.get("/", getSamples);
router.put("/:id", updateSample);
router.delete("/:id", deleteSample);

module.exports = router;
