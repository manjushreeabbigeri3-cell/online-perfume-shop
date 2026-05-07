const express = require("express");
const router = express.Router();
const authMiddleware = require("../authMiddleware");
const {
  addToCart,
  getCart,
  updateCart,
  deleteCart,
  clearCart
} = require("../controllers/cartController");

router.post("/", authMiddleware, addToCart);
router.get("/:email", getCart);
router.put("/:email", updateCart);
router.delete("/:email", deleteCart);
router.delete("/clear/:email", clearCart);

module.exports = router;