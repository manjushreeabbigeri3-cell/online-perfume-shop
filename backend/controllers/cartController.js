const Cart = require("../models/Cart");

// ADD TO CART (POST)
exports.addToCart = async (req, res) => {
  try {
    console.log(req.body);
   
    const { email,productId, name, price, image } = req.body;

    const item = new Cart({
      userEmail:req.user.email,
      productId,
      name,
      price,
      image,
    });

    await item.save();
    res.status(201).json(item);
  } catch (error) {
    console.log(error);
    res.status(500).json(error.message);
  }
};

// GET USER CART (GET)
exports.getCart = async (req, res) => {
  try {
    const data = await Cart.find({ userId: req.params.email });
    res.json(data);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// UPDATE CART (PUT)
exports.updateCart = async (req, res) => {
  try {
    const data = await Cart.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(data);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// DELETE ONE ITEM (DELETE)
exports.deleteCart = async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// CLEAR FULL CART (DELETE ALL)
exports.clearCart = async (req, res) => {
  try {
    await Cart.deleteMany({ userId: req.params.email });
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};