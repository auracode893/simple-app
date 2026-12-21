import User from "../models/User.js";
import bcrypt from "bcrypt";

// REGISTER  (POST /api/register)
export const register = async (req, res) => {
  try {
    const { name, email, password, phone, course } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed, phone, course });

    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// LOGIN  (POST /api/login)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ONE USER  (GET /api/users/:id)  -> used by Dashboard
export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL STUDENTS  (GET /api/users)  -> used by Admin
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "student" }).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE STUDENT  (PUT /api/users/:id)  -> used by Admin
export const updateUser = async (req, res) => {
  try {
    const { name, email, phone, course } = req.body;
    await User.findByIdAndUpdate(req.params.id, { name, email, phone, course });
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
