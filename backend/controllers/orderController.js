const Order = require("../models/Order");

// PLACE ORDER (POST)
exports.placeOrder = async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
};

// GET ALL ORDERS (GET)
exports.getOrders = async (req, res) => {
  const data = await Order.find({ userId: req.params.userId });
  res.json(data);
};

// GET SINGLE ORDER
exports.getOrder = async (req, res) => {
  const data = await Order.findById(req.params.id);
  res.json(data);
};

// UPDATE ORDER (PUT) → status change
exports.updateOrder = async (req, res) => {
  const data = await Order.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

// DELETE ORDER
exports.deleteOrder = async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "Order deleted" });
};