
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getSamples,
  createSample,
  updateSample,
  deleteSample
} = require("../controllers/sampleController");

const {
  uploadSampleImage
} = require("../middleware/sampleUpload");

router.use(protect);

router.get("/", getSamples);

router.post(
  "/",
  uploadSampleImage,
  createSample
);

router.put(
  "/:id",
  uploadSampleImage,
  updateSample
);

router.delete("/:id", deleteSample);

module.exports = router;
