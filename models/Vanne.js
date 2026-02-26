const mongoose = require("mongoose");

const vanneSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  status: {
    type: Boolean, // ON | OFF
    required: true,
  },
  description: {
    type: String,
  },
  level: {
    type: Number, // 0-100
    min: 0,
    max: 100,
  },
  longitude: {
    type: Number,
    //required: true,
  },
  latitude: {
    type: Number,
    //required: true,
  },
});

module.exports = mongoose.model("Vanne", vanneSchema);
