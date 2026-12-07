
const mongoose = require("mongoose");
const WaterSample = require("../models/WaterSample");
const cloudinary = require("../config/cloudinary");

const sampleScope = (req) =>
  req.user.role === "admin"
    ? {}
    : { createdBy: req.user._id };

// GET SAMPLES
exports.getSamples = async (req, res, next) => {
  try {
    const samples = await WaterSample.find(sampleScope(req))
      .sort({ sampleDate: -1, createdAt: -1 });

    return res.json({
      success: true,
      count: samples.length,
      data: samples
    });

  } catch (error) {
    next(error);
  }
};

// CREATE SAMPLE
exports.createSample = async (req, res, next) => {
  try {
    const {
      riverName,
      location,
      sampleDate,
      pH,
      turbidity,
      temperature,
      dissolvedOxygen
    } = req.body;

    if (
      !riverName?.trim() ||
      !location?.trim() ||
      !sampleDate ||
      pH === undefined || pH === "" ||
      turbidity === undefined || turbidity === "" ||
      temperature === undefined || temperature === "" ||
      dissolvedOxygen === undefined || dissolvedOxygen === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all sample fields"
      });
    }

    const values = [
      Number(pH),
      Number(turbidity),
      Number(temperature),
      Number(dissolvedOxygen)
    ];

    if (values.some(value => !Number.isFinite(value))) {
      return res.status(400).json({
        success: false,
        message: "All measurement fields must be valid numbers"
      });
    }

    if (Number(pH) < 0 || Number(pH) > 14) {
      return res.status(400).json({
        success: false,
        message: "pH must be between 0 and 14"
      });
    }

    const sample = await WaterSample.create({
      riverName: riverName.trim(),
      location: location.trim(),
      sampleDate,
      pH: Number(pH),
      turbidity: Number(turbidity),
      temperature: Number(temperature),
      dissolvedOxygen: Number(dissolvedOxygen),

      createdBy: req.user._id,

      imageUrl: req.file?.path || "",
      imagePublicId: req.file?.filename || ""
    });

    return res.status(201).json({
      success: true,
      message: "Water sample saved in MongoDB Atlas",
      data: sample
    });

  } catch (error) {
    next(error);
  }
};

// UPDATE SAMPLE
exports.updateSample = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid sample ID"
      });
    }

    const sample = await WaterSample.findOne({
      _id: id,
      ...sampleScope(req)
    });

    if (!sample) {
      return res.status(404).json({
        success: false,
        message: "Sample not found or access denied"
      });
    }

    const fields = [
      "riverName",
      "location",
      "sampleDate",
      "pH",
      "turbidity",
      "temperature",
      "dissolvedOxygen"
    ];

    for (const field of fields) {
      if (req.body[field] !== undefined) {
        sample[field] = req.body[field];
      }
    }

    if (req.file) {
      const oldPublicId = sample.imagePublicId;

      sample.imageUrl = req.file.path;
      sample.imagePublicId = req.file.filename;

      if (oldPublicId) {
        try {
          await cloudinary.uploader.destroy(oldPublicId);
        } catch (error) {
          console.error(error.message);
        }
      }
    }

    await sample.save();

    return res.json({
      success: true,
      message: "Water sample updated in MongoDB Atlas",
      data: sample
    });

  } catch (error) {
    next(error);
  }
};

// DELETE SAMPLE
exports.deleteSample = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid sample ID"
      });
    }

    const sample = await WaterSample.findOneAndDelete({
      _id: id,
      ...sampleScope(req)
    });

    if (!sample) {
      return res.status(404).json({
        success: false,
        message: "Sample not found or access denied"
      });
    }

    if (sample.imagePublicId) {
      try {
        await cloudinary.uploader.destroy(
          sample.imagePublicId
        );
      } catch (error) {
        console.error(error.message);
      }
    }

    return res.json({
      success: true,
      message: "Water sample deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};
