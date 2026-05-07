const Product = require("../models/Product");

// CREATE
exports.addProduct = async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
};

// GET ALL
exports.getProducts = async (req, res) => {
  const data = await Product.find();
  res.json(data);
};

// GET ONE
exports.getProduct = async (req, res) => {
  const data = await Product.findById(req.params.id);
  res.json(data);
};

// UPDATE
exports.updateProduct = async (req, res) => {
  const data = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
};

// DELETE
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};