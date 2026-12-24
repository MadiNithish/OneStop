const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const safeUser = (user) => ({
  id: user._id, name: user.name, email: user.email, role: user.role,
  phone: user.phone, education: user.education, educationStage: user.educationStage || "", currentGoal: user.currentGoal || "", college: user.college,
  graduationYear: user.graduationYear, location: user.location,
  skills: user.skills, interests: user.interests, bio: user.bio,
  createdAt: user.createdAt
});

const registerUser = async (req, res) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required." });
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: "Enter a valid email address." });
    if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters." });
    if (await User.findOne({ email })) return res.status(409).json({ message: "An account with this email already exists." });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role: "student" });
    return res.status(201).json({ message: "Account created successfully. Please log in.", user: safeUser(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "An account with this email already exists." });
    return res.status(500).json({ message: "Unable to create account right now." });
  }
};

const loginUser = async (req, res) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Invalid email or password." });
    if (!process.env.JWT_SECRET) return res.status(500).json({ message: "Authentication is not configured on the server." });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    return res.json({ message: "Login successful.", token, user: safeUser(user) });
  } catch (error) {
    return res.status(500).json({ message: "Unable to log in right now." });
  }
};

const getUserProfile = async (req, res) => res.json({ message: "Profile fetched successfully.", user: safeUser(req.user) });

const updateUserProfile = async (req, res) => {
  try {
    const allowed = ["name", "phone", "education", "educationStage", "currentGoal", "college", "graduationYear", "location", "skills", "interests", "bio"];
    const body = req.body || {};
    for (const key of allowed) {
      if (body[key] !== undefined) {
        if (["skills", "interests"].includes(key)) {
          if (!Array.isArray(body[key])) return res.status(400).json({ message: `${key} must be a list.` });
          req.user[key] = [...new Set(body[key].map(v => String(v).trim()).filter(Boolean))].slice(0, 30);
        } else if (key === "educationStage") {
          const value = String(body[key]).trim();
          if (!["", "school", "undergraduate", "graduate"].includes(value)) return res.status(400).json({ message: "Choose a valid education stage." });
          req.user[key] = value;
        } else if (key === "currentGoal") {
          const value = String(body[key]).trim();
          if (!["", "continue_education", "higher_studies", "find_job", "improve_skills"].includes(value)) return res.status(400).json({ message: "Choose a valid current goal." });
          req.user[key] = value;
        } else if (key === "graduationYear") {
          const year = body[key] === "" || body[key] === null ? null : Number(body[key]);
          if (year !== null && (!Number.isInteger(year) || year < 1980 || year > 2100)) return res.status(400).json({ message: "Enter a valid graduation year." });
          req.user[key] = year;
        } else {
          req.user[key] = String(body[key]).trim();
        }
      }
    }
    await req.user.save();
    return res.json({ message: "Profile updated successfully.", user: safeUser(req.user) });
  } catch (error) {
    return res.status(400).json({ message: "Unable to update profile. Check your details." });
  }
};

const deleteUserAccount = async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  return res.json({ message: "User account deleted successfully." });
};

module.exports = { registerUser, loginUser, getUserProfile, updateUserProfile, deleteUserAccount };
