
const mongoose = require("mongoose");
const Task = require("../models/Task");

const uploadTaskAttachment = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image"
      });
    }

    const task = await Task.findOne({
      _id: id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    task.attachmentUrl = req.file.path;
    task.attachmentPublicId = req.file.filename;

    await task.save();

    return res.status(200).json({
      success: true,
      message: "Task attachment uploaded successfully",
      task
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { uploadTaskAttachment };
