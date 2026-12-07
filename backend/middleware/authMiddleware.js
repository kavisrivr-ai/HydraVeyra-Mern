
const { verifyToken } = require("../utils/authUtils");
const User = require("../models/User");
const { logActivity } = require("../services/activityService");

// Get JWT from HttpOnly cookie or Authorization header
const getTokenFromRequest = (req) => {
  const cookieHeader = req.headers.cookie || "";

  const tokenCookie = cookieHeader
    .split(";")
    .map(item => item.trim())
    .find(item => item.startsWith("hydra_token="));

  if (tokenCookie) {
    return decodeURIComponent(
      tokenCookie.slice("hydra_token=".length)
    );
  }

  const authHeader = req.headers.authorization || "";

  if (authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }

  return null;
};

// Authentication middleware
const protect = async (req, res, next) => {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first"
      });
    }

    const decoded = verifyToken(token);

    const user = await User.findById(decoded.sub);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User no longer exists"
      });
    }

    // Normalize old role
    if (user.role === "user") {
      user.role = "member";
      await user.save();
    }

    req.user = user;

    // Audit successful authenticated write requests
    res.on("finish", () => {
      const method = req.method.toUpperCase();

      const writeMethods = [
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ];

      if (
        writeMethods.includes(method) &&
        res.statusCode >= 200 &&
        res.statusCode < 300
      ) {
        const endpoint = req.originalUrl.split("?")[0];

        logActivity({
          user: req.user,
          action: method,
          description: `${req.user.name} performed ${method} on ${endpoint}`,
          endpoint,
          statusCode: res.statusCode
        });
      }
    });

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired login session"
    });
  }
};

// Role-based authorization
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Insufficient permissions."
      });
    }

    next();
  };
};

module.exports = {
  protect,
  authorize
};
