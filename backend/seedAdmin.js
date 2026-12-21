// Run once:  node seedAdmin.js   ->  admin@test.com / admin123
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./models/User.js";

await mongoose.connect(process.env.MONGO_URI);

const exists = await User.findOne({ email: "admin@cdac.edu.in" });
if (exists) {
  console.log("Admin already exists");
} else {
  const hashed = await bcrypt.hash("admin123", 10);
  await User.create({ name: "Admin", email: "admin@cdac.edu.in", password: hashed, role: "admin" });
  console.log("Admin created: admin@cdac.edu.in / admin123");
}
process.exit();
