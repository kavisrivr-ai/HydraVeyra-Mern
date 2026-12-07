
const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const {
  uploadTaskImage
} = require("../middleware/taskUpload");

const {
  uploadTaskAttachment
} = require("../controllers/taskAttachmentController");

router.use(protect);

// ADMIN + MEMBER: READ ONLY ACCESS
router.get("/", getTasks);
router.get("/:id", getTaskById);

// ADMIN ONLY: CREATE
router.post("/", authorize("admin"), createTask);

// ADMIN ONLY: UPDATE
router.put("/:id", authorize("admin"), updateTask);

// ADMIN ONLY: DELETE
router.delete("/:id", authorize("admin"), deleteTask);

// ADMIN ONLY: UPLOAD TASK ATTACHMENT
router.post(
  "/:id/attachment",
  authorize("admin"),
  uploadTaskImage,
  uploadTaskAttachment
);

module.exports = router;
