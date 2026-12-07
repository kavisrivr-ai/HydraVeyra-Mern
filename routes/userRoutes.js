
const express = require("express");
const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {
  listUsers,
  updateUserRole
} = require("../controllers/adminUserController");

router.use(protect, authorize("admin"));

router.get("/", listUsers);

router.patch("/:id/role", updateUserRole);

module.exports = router;
