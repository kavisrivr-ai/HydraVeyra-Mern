
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Security middleware
app.use(helmet());

// 2. CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174"
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// 3. JSON middleware
app.use(express.json());

// 4. Home route
app.get("/", (req, res) => {
  res.json({
    project: "HydraVeyra",
    message: "Welcome to HydraVeyra Backend!",
    status: "Running"
  });
});

// 5. API health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    project: "HydraVeyra",
    message: "HydraVeyra API Connected Successfully!",
    status: "Online"
  });
});

// 6. User API routes
app.use("/api/users", userRoutes);

// 7. Task API routes
app.use("/api/tasks", taskRoutes);

// 8. Handle unknown routes
app.use((req, res, next) => {
  const error = new Error(
    `API route not found: ${req.originalUrl}`
  );

  error.statusCode = 404;
  next(error);
});

// 9. Global error middleware
app.use(errorMiddleware);

// 10. Connect database and start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("       HYDRAVEYRA SERVER");
      console.log("--------------------------------");
      console.log(`Server running: http://localhost:${PORT}`);
      console.log(`API health: http://localhost:${PORT}/api/health`);
      console.log(`User API: http://localhost:${PORT}/api/users`);
      console.log(`Task API: http://localhost:${PORT}/api/tasks`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
