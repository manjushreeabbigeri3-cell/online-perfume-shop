// controllers/authController.js
const jwt = require("jsonwebtoken");

// dummy user check (replace with DB later)
exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Example check
  if (email !== "manju@gmail.com" || password !== "1234") {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // 🔥 Create token
  const token = jwt.sign(
    { email: email },   // payload
    "secretKey",        // secret
    { expiresIn: "1d" }
  );

  res.json({ token });
};