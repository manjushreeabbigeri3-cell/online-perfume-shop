const router = require("express").Router();
const { verify } = require("jsonwebtoken");
const { signup, login,verifyOtp } = require("../controllers/userController");

router.post("/signup", signup);
router.post("/login", login);
router.post("/verify", verifyOtp);

module.exports = router;