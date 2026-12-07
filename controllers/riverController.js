
const River = require("../models/River");

exports.getRivers = async (req, res, next) => {
  try {
    const rivers = await River.find().sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: rivers.length,
      data: rivers
    });

  } catch (error) {
    next(error);
  }
};

exports.createRiver = async (req, res, next) => {
  try {
    const { riverName, location, status } = req.body;

    if (!riverName?.trim() || !location?.trim()) {
      return res.status(400).json({
        success: false,
        message: "River name and location are required"
      });
    }

    const river = await River.create({
      riverName: riverName.trim(),
      location: location.trim(),
      status: status || "Monitoring"
    });

    return res.status(201).json({
      success: true,
      message: "River saved in MongoDB Atlas",
      data: river
    });

  } catch (error) {
    next(error);
  }
};

exports.updateRiver = async (req, res, next) => {
  try {
    const updates = {};

    for (const key of ["riverName", "location", "status"]) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const river = await River.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!river) {
      return res.status(404).json({
        success: false,
        message: "River not found"
      });
    }

    return res.json({
      success: true,
      message: "River updated",
      data: river
    });

  } catch (error) {
    next(error);
  }
};

exports.deleteRiver = async (req, res, next) => {
  try {
    const river = await River.findByIdAndDelete(req.params.id);

    if (!river) {
      return res.status(404).json({
        success: false,
        message: "River not found"
      });
    }

    return res.json({
      success: true,
      message: "River deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};
