const mongoose = require("mongoose");

async function mongoDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB");
  } catch (error) {
    console.error("DB Error:", error.message);
  }
}

module.exports = mongoDb;
