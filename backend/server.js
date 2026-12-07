
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const http = require("http");

require("dotenv").config();

// Existing routes
const authRoutes = require("./routes/authRoutes");
const riverRoutes = require("./routes/riverRoutes");
const sampleRoutes = require("./routes/sampleRoutes");
const taskRoutes = require("./routes/taskRoutes");
const aiRoutes = require("./routes/aiRoutes");
const userRoutes = require("./routes/userRoutes");

// New workspace route
const workspaceRoutes = require("./routes/workspaceRoutes");

// New Socket.IO setup
const setupSocket = require("./socket/socketServer");

const app = express();

const PORT = process.env.PORT || 5000;

// Security
app.use(helmet());

// CORS
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174"
  ],
  credentials: true,
  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS"
  ],
  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ]
}));

// Body parser
app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({
  extended: true
}));

// HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "HydraVeyra API Connected Successfully",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected"
  });
});

// EXISTING API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/rivers", riverRoutes);
app.use("/api/samples", sampleRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/users", userRoutes);

// NEW WORKSPACE ROUTE
app.use("/api/workspace", workspaceRoutes);

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("API Error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      success: false,
      message: "Image size must not exceed 5 MB"
    });
  }

  return res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// DATABASE + HTTP + SOCKET.IO SERVER
async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI missing in backend/.env");
    }

    if (
      !process.env.JWT_SECRET ||
      process.env.JWT_SECRET.length < 32
    ) {
      throw new Error(
        "JWT_SECRET must contain at least 32 characters"
      );
    }

    // Connect MongoDB
    await mongoose.connect(
      process.env.MONGO_URI,
      {
        family: 4,
        serverSelectionTimeoutMS: 15000
      }
    );

    console.log("MongoDB Atlas Connected Successfully!");

    // Create HTTP server
    const httpServer = http.createServer(app);

    // Initialize Socket.IO
    setupSocket(httpServer);

    // Start server
    httpServer.listen(PORT, () => {
      console.log(
        `HydraVeyra Backend Started: http://localhost:${PORT}`
      );

      console.log(
        `Socket.IO is running on port ${PORT}`
      );

      console.log(
        `Health: http://localhost:${PORT}/api/health`
      );
    });

  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);
  }
}

startServer();
