const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const JWT_SECRET = "supersecret"; // use .env in production

// Register User
exports.signup = (req, res) => {
  const { name, email, password } = req.body;

  User.findByEmail(email, async (err, result) => {
    if (err) return res.status(500).json({ msg: "DB error" });
    if (result.length > 0) return res.status(400).json({ msg: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    User.create(name, email, hashedPassword, (err, result) => {
      if (err) return res.status(500).json({ msg: "Error creating user" });
      res.json({ msg: "User registered successfully" });
    });
  });
};

// Login User
exports.signin = (req, res) => {
  const { email, password } = req.body;

  User.findByEmail(email, async (err, result) => {
    if (err) return res.status(500).json({ msg: "DB error" });
    if (result.length === 0) return res.status(400).json({ msg: "User not found" });

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  });
};
