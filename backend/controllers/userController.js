const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

// SIGNUP
exports.signup = async (req, res) => {
  try {
    const { name, age, gender, email, mobile, address, password } = req.body;

    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists" });
    }

    // hash password
    const hash = await bcrypt.hash(password, 10);

    // generate OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    console.log("OTP is:", otp);

    // save user
    const user = new User({
      name,
      age,
      gender,
      email,
      mobile,
      address,
      password: hash,
      otp
    });

    await user.save();

    // email setup
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your_email@gmail.com",
        pass: "your_app_password"
      }
    });

    // send OTP
    await transporter.sendMail({
      to: email,
      subject: "OTP Verification",
      text: 'Your OTP is ${otp}'
    });

    console.log("OTP is:",otp);

    res.json({ message: "Signup successful",otp:otp });

  } catch (err) {
    console.log(err); // IMPORTANT for debugging
    res.status(500).json({ error: "Something went wrong" });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.json({ message: "User not found" });

    if (user.otp !== otp) {
      return res.json({ message: "Invalid OTP" });
    }

    res.json({ message: "OTP verified successfully" });

  } catch (err) {
    res.status(500).json({ error: "Verification error" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ message: "Wrong password" });

    const token = jwt.sign({ id: user._id }, "secret", {
      expiresIn: "1d"
    });

    res.json({ message: "Login successful", token, user });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Login error" });
  }
};