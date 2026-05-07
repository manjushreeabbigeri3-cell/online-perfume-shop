const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  email: {
    type: String,   // or ObjectId (later you can change)
    required: true,
  },
  productId: {
    type: String,
    required: true,
  },
  name: String,
  price: Number,
  image: String,
  quantity: {
    type: Number,
    default: 1,
  },
});

module.exports = mongoose.model("Cart", cartSchema)