
const mongoose = require("mongoose");
const http = require("http");

require("dotenv").config();

const app = require("./app");
const setupSocket = require("./socket/socketServer");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI missing in backend/.env");
    }

    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
      throw new Error("JWT_SECRET must contain at least 32 characters");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      family: 4,
      serverSelectionTimeoutMS: 15000
    });

    console.log("MongoDB Atlas Connected Successfully!");

    const httpServer = http.createServer(app);

    setupSocket(httpServer);

    httpServer.listen(PORT, () => {
      console.log(`HydraVeyra Backend Started: http://localhost:${PORT}`);
      console.log(`Socket.IO is running on port ${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
