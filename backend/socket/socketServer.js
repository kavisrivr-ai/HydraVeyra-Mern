
const { Server } = require("socket.io");

const User = require("../models/User");
const ChatMessage = require("../models/ChatMessage");

const { verifyToken } = require("../utils/authUtils");

const {
  setIO,
  logActivity
} = require("../services/activityService");

// Allowed frontend URLs
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174"
];

// SOCKET AUTHENTICATION
const socketAuth = async (socket, next) => {
  try {
    const cookieHeader =
      socket.handshake.headers.cookie || "";

    // Find HydraVeyra JWT cookie
    const tokenCookie = cookieHeader
      .split(";")
      .find(item =>
        item.trim().startsWith("hydra_token=")
      );

    const token = tokenCookie
      ? decodeURIComponent(
          tokenCookie.trim().slice("hydra_token=".length)
        )
      : socket.handshake.auth?.token;

    // Check token
    if (!token) {
      console.log("Authentication Required");
      return next(new Error("Authentication Required"));
    }

    // Verify JWT
    const decoded = verifyToken(token);

    // Find user in MongoDB
    const user = await User.findById(decoded.sub);

    if (!user) {
      return next(new Error("User not found"));
    }

    // Normalize old role
    if (user.role === "user") {
      user.role = "member";
      await user.save();
    }

    // Store user details
    socket.data.user = user;

    next();

  } catch (error) {
    console.log("Socket Authentication Failed:", error.message);

    next(new Error("Invalid or expired token"));
  }
};

// SOCKET.IO SERVER
const setupSocket = (httpServer) => {

  const io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      credentials: true,
      methods: ["GET", "POST"]
    }
  });

  setIO(io);

  // Authenticate before connection
  io.use(socketAuth);

  // When user successfully connects
  io.on("connection", (socket) => {

    const user = socket.data.user;

    // Join workspace room
    socket.join("workspace");

    // Show same Socket ID in backend terminal
    console.log("--------------------------------");
    console.log("HydraVeyra Socket Connected");
    console.log("User:", user.name);
    console.log("Role:", user.role);
    console.log("Socket ID:", socket.id);
    console.log("--------------------------------");

    // Send connection details to frontend
    socket.emit("socket:connected", {
      socketId: socket.id,
      userName: user.name,
      role: user.role
    });

    // CHAT MESSAGE
    socket.on("chat:send", async (payload, callback) => {
      try {
        const messageText =
          typeof payload?.message === "string"
            ? payload.message.trim()
            : "";

        if (!messageText || messageText.length > 1000) {
          if (typeof callback === "function") {
            callback({
              success: false,
              message: "Message must contain 1-1000 characters"
            });
          }
          return;
        }

        // Save message in MongoDB
        const savedMessage = await ChatMessage.create({
          sender: user._id,
          senderName: user.name,
          senderRole: user.role,
          message: messageText
        });

        // Save activity and Winston audit log
        await logActivity({
          user,
          action: "CHAT_MESSAGE",
          description: `${user.name} sent a workspace chat message`,
          endpoint: "Socket.IO / chat:send",
          statusCode: 200
        });

        // Send message to all workspace users
        io.to("workspace").emit(
          "chat:new-message",
          savedMessage.toObject()
        );

        if (typeof callback === "function") {
          callback({
            success: true,
            message: savedMessage
          });
        }

      } catch (error) {
        console.error("Chat Error:", error.message);

        if (typeof callback === "function") {
          callback({
            success: false,
            message: "Unable to send message"
          });
        }
      }
    });

    // DISCONNECT
    socket.on("disconnect", (reason) => {
      console.log("--------------------------------");
      console.log("User Disconnected:", user.name);
      console.log("Socket ID:", socket.id);
      console.log("Reason:", reason);
      console.log("--------------------------------");
    });
  });

  return io;
};

module.exports = setupSocket;
