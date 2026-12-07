
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("--------------------------------");
    console.log("   MONGODB ATLAS CONNECTED");
    console.log("--------------------------------");
    console.log("Database: hydraveyra");
  } catch (error) {
    console.error("MongoDB Atlas Connection Error:", error.message);
    throw error;
  }
};

module.exports = connectDB;
