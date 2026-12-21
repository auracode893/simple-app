import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  course: String,
  role: { type: String, default: "student" },
});

export default mongoose.model("User", userSchema);
