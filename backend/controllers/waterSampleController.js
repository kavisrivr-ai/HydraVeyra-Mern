const WaterSample = require("../models/WaterSample");

const allowedFields = [
  "riverName",
  "location",
  "sampleDate",
  "pH",
  "turbidity",
  "temperature",
  "dissolvedOxygen"
];

const sanitizeInput = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Invalid request data");
  }

  const cleanData = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      const value = body[field];

      if (
        typeof value === "object" &&
        value !== null
      ) {
        throw new Error(`Invalid value for ${field}`);
      }

      cleanData[field] =
        typeof value === "string" ? value.trim() : value;
    }
  }

  if (Object.keys(cleanData).length === 0) {
    throw new Error("No valid fields provided");
  }

  return cleanData;
};

// CREATE
exports.createSample = async (req, res) => {
  try {
    const data = sanitizeInput(req.body);

   const sample = await WaterSample.create({
  ...data,
  createdBy: req.user._id
});

    res.status(201).json({
      success: true,
      message: "Water sample created successfully",
      data: sample
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// READ
exports.getSamples = async (req, res) => {
  try {
    const samples = await WaterSample.find().sort({
      sampleDate: -1
    });

    res.status(200).json({
      success: true,
      count: samples.length,
      data: samples
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE
exports.updateSample = async (req, res) => {
  try {
    const data = sanitizeInput(req.body);

    const sample = await WaterSample.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      {
        new: true,
        runValidators: true
      }
    );

    if (!sample) {
      return res.status(404).json({
        success: false,
        message: "Water sample not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Water sample updated successfully",
      data: sample
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE
exports.deleteSample = async (req, res) => {
  try {
    const sample = await WaterSample.findByIdAndDelete(
      req.params.id
    );

    if (!sample) {
      return res.status(404).json({
        success: false,
        message: "Water sample not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Water sample deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};