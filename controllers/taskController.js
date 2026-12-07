
const mongoose = require("mongoose");
const Task = require("../models/Task");

const taskScope = (req) =>
  req.user.role === "admin" ? {} : { user: req.user._id };

// CREATE TASK
const createTask = async (req, res, next) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      dueDate
    } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || "",
      status: status || "Pending",
      priority: priority || "Medium",
      dueDate: dueDate || null,
      user: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: "Task saved successfully in MongoDB Atlas",
      task
    });

  } catch (error) {
    next(error);
  }
};

// GET TASKS
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find(taskScope(req))
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: tasks.length,
      tasks
    });

  } catch (error) {
    next(error);
  }
};

// GET SINGLE TASK
const getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const task = await Task.findOne({
      _id: req.params.id,
      ...taskScope(req)
    }).populate("user", "name email role");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or access denied"
      });
    }

    return res.json({ success: true, task });

  } catch (error) {
    next(error);
  }
};

// UPDATE TASK
const updateTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
      "dueDate"
    ];

    const updates = {};

    allowedFields.forEach(field => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });

    if (updates.title !== undefined) {
      if (!updates.title?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title cannot be empty"
        });
      }

      updates.title = updates.title.trim();
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        ...taskScope(req)
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or access denied"
      });
    }

    return res.json({
      success: true,
      message: "Task updated in MongoDB Atlas",
      task
    });

  } catch (error) {
    next(error);
  }
};

// DELETE TASK
const deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      ...taskScope(req)
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or access denied"
      });
    }

    return res.json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};
