
const mongoose = require("mongoose");

const waterSampleSchema = new mongoose.Schema(
  {
    riverName: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    sampleDate: {
      type: Date,
      required: true
    },

    pH: {
      type: Number,
      required: true
    },

    turbidity: {
      type: Number,
      required: true
    },

    temperature: {
      type: Number,
      required: true
    },

    dissolvedOxygen: {
      type: Number,
      required: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    imageUrl: {
      type: String,
      default: ""
    },

    imagePublicId: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("WaterSample", waterSampleSchema);
