
const mongoose = require("mongoose");

const riverSchema = new mongoose.Schema(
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
    status: {
      type: String,
      default: "Monitoring"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("River", riverSchema, "rivers");
