
const express = require("express");
const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {
  getRivers,
  createRiver,
  updateRiver,
  deleteRiver
} = require("../controllers/riverController");

router.use(protect);

router.get("/", getRivers);

router.post("/", authorize("admin"), createRiver);

router.put("/:id", authorize("admin"), updateRiver);

router.delete("/:id", authorize("admin"), deleteRiver);

module.exports = router;
