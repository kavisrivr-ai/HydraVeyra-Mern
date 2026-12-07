
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    actorName: {
      type: String,
      required: true
    },

    actorRole: {
      type: String,
      enum: ["admin", "member"],
      required: true
    },

    action: {
      type: String,
      required: true
    },

    entityType: {
      type: String,
      default: "workspace"
    },

    description: {
      type: String,
      required: true
    },

    endpoint: {
      type: String,
      default: ""
    },

    statusCode: {
      type: Number,
      default: 200
    }
  },
  { timestamps: true }
);

activitySchema.index({ createdAt: -1 });

module.exports = mongoose.model("Activity", activitySchema);
