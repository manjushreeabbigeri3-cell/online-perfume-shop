const router = require("express").Router();
const {
  placeOrder,
  getOrders,
  getOrder,
  updateOrder,
  deleteOrder
} = require("../controllers/orderController");

router.post("/", placeOrder);
router.get("/:userId", getOrders);
router.get("/single/:id", getOrder);
router.put("/:id", updateOrder);
router.delete("/:id", deleteOrder);

module.exports = router;