const connectDB = require("../models/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { ObjectId } = require("mongodb");

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// -----------------------------
// User Login
// -----------------------------
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const db = await connectDB();
    const user = await db.collection("users").findOne({ email });

    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id.toString(), email: user.email, isAdmin: user.isAdmin },
      JWT_SECRET
    );

    res.json({ token });
  } catch (err) {
    console.error("User login error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// -----------------------------
// User Registration
// -----------------------------
exports.register = async (req, res) => {
  const { name, email, password, phone, dob } = req.body;

  try {
    const db = await connectDB();
    const existingUser = await db.collection("users").findOne({ email });
    if (existingUser) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      phone,
      dob,
      isAdmin: false
    });

    const token = jwt.sign(
      { id: result.insertedId.toString(), email, isAdmin: false },
      JWT_SECRET
    );

    res.status(201).json({ token });
  } catch (err) {
    console.error("User registration error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// -----------------------------
// Admin Login
// -----------------------------
exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;

  // Hardcoded super admin
  if (email === "admin@gmail.com" && password === "admin") {
    const token = jwt.sign(
      { id: "000000000000000000000000", email, isAdmin: true },
      JWT_SECRET
    );
    return res.json({ token });
  }

  try {
    const db = await connectDB();
    const admin = await db.collection("users").findOne({ email, isAdmin: true });

    if (!admin) return res.status(401).json({ error: "Invalid admin credentials" });

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) return res.status(401).json({ error: "Invalid admin credentials" });

    const token = jwt.sign(
      { id: admin._id.toString(), email: admin.email, isAdmin: true },
      JWT_SECRET
    );

    res.json({ token });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// -----------------------------
// Admin Registration
// -----------------------------
exports.adminRegister = async (req, res) => {
  const { name, email, password, adminCode } = req.body;

  // Allow special admin code to create super admin without DB
  if (adminCode === "DEAKIN2024") {
    const token = jwt.sign(
      { id: "000000000000000000000000", email, isAdmin: true },
      JWT_SECRET
    );
    return res.json({ token });
  }

  try {
    const db = await connectDB();
    const existingAdmin = await db.collection("users").findOne({ email });
    if (existingAdmin) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      isAdmin: true
    });

    const token = jwt.sign(
      { id: result.insertedId.toString(), email, isAdmin: true },
      JWT_SECRET
    );

    res.status(201).json({ token });
  } catch (err) {
    console.error("Admin registration error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// -----------------------------
// Get current user (/me)
// -----------------------------
exports.getUserDetails = async (req, res) => {
  try {
    if (!req.user || !req.user.id)
      return res.status(400).json({ error: "User ID not found in token" });

    const db = await connectDB();
    let user;

    // Handle hardcoded super admin
    if (req.user.id === "000000000000000000000000") {
      user = { id: "admin", email: req.user.email, isAdmin: true };
    } else {
      user = await db.collection("users").findOne(
        { _id: new ObjectId(req.user.id) },
        { projection: { password: 0 } }
      );
    }

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ success: true, user });
  } catch (err) {
    console.error("Get user details error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// -----------------------------
// Admin-only actions
// -----------------------------
exports.getAllClients = async (req, res) => {
  try {
    const db = await connectDB();
    const users = await db.collection("users")
      .find({ isAdmin: false }, { projection: { password: 0 } })
      .toArray();

    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.getAllAdmins = async (req, res) => {
  try {
    const db = await connectDB();
    const admins = await db.collection("users")
      .find({ isAdmin: true }, { projection: { password: 0 } })
      .toArray();

    res.json(admins);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const db = await connectDB();
    const result = await db.collection("users").deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0)
      return res.status(404).json({ error: "User not found" });

    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.updateUser = async (req, res) => {
  const { name, phone, dob } = req.body;

  try {
    const db = await connectDB();
    const result = await db.collection("users").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { name, phone, dob } }
    );

    if (result.matchedCount === 0)
      return res.status(404).json({ error: "User not found" });

    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};
