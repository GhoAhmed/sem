const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://ahmedgodhbeni_db_user:123456*@cluster0.mh86dle.mongodb.net/",
      {
        //useNewUrlParser: true,
        //useUnifiedTopology: true
      },
    );
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
