const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("mongo", process.env.MONGODB_URL) ;
    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1); 
  }
};

module.exports = connectDB;
