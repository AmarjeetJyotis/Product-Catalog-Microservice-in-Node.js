const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Mongo URI:");
    console.log(process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("Database Connection Failed");
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;
