const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  email: { type: String, unique: true },
  mobile: String,
  address: String,
  password: String,
  otp: String
});

module.exports = mongoose.model("User", userSchema);