
const Activity = require("../models/Activity");
const logger = require("./logger");

let ioInstance = null;

const setIO = (io) => {
  ioInstance = io;
};

const logActivity = async ({
  user,
  action,
  description,
  endpoint,
  statusCode
}) => {
  try {
    if (!user || !user._id) return;

    const activity = await Activity.create({
      actor: user._id,
      actorName: user.name,
      actorRole: user.role,
      action,
      description,
      endpoint: endpoint || "",
      entityType: "workspace",
      statusCode: statusCode || 200
    });

    logger.info("Workspace audit activity", {
      activityId: activity._id.toString(),
      userId: user._id.toString(),
      userName: user.name,
      role: user.role,
      action,
      endpoint,
      statusCode
    });

    if (ioInstance) {
      ioInstance.to("workspace").emit(
        "activity:new",
        activity
      );
    }

    return activity;
  } catch (error) {
    logger.error("Activity logging failed", {
      message: error.message
    });
  }
};

module.exports = {
  setIO,
  logActivity
};
