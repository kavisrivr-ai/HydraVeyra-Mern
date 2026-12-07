
import { io } from "socket.io-client";

// Connect to HydraVeyra backend
const socket = io("http://localhost:5000", {
  withCredentials: true,
  transports: ["websocket", "polling"],
  autoConnect: true
});

// Successful connection
socket.on("connect", () => {
  console.log("--------------------------------");
  console.log("HydraVeyra Socket Connected");
  console.log("Socket ID:", socket.id);
  console.log("--------------------------------");
});

// Receive connection details from backend
socket.on("socket:connected", (data) => {
  console.log("Authenticated User:", data.userName);
  console.log("User Role:", data.role);
  console.log("Backend Socket ID:", data.socketId);

  console.log(
    "Frontend and Backend Socket IDs Match:",
    socket.id === data.socketId
  );
});

// Authentication or connection error
socket.on("connect_error", (error) => {
  console.log("Socket Connection Error:", error.message);
});

// Disconnection
socket.on("disconnect", (reason) => {
  console.log("Socket Disconnected:", reason);
});

export default socket;
