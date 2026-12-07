const express = require("express");

const router = express.Router();

const {
  createSample,
  getSamples,
  updateSample,
  deleteSample
} = require("../controllers/waterSampleController");

router.post("/", createSample);
router.get("/", getSamples);
router.put("/:id", updateSample);
router.delete("/:id", deleteSample);

module.exports = router;