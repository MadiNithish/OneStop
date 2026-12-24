const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8 },
  role: { type: String, enum: ["student", "admin"], default: "student" },
  phone: { type: String, default: "", trim: true },
  education: { type: String, default: "", trim: true },
  educationStage: { type: String, enum: ["", "school", "undergraduate", "graduate"], default: "" },
  currentGoal: { type: String, enum: ["", "continue_education", "higher_studies", "find_job", "improve_skills"], default: "" },
  college: { type: String, default: "", trim: true },
  graduationYear: { type: Number, default: null },
  location: { type: String, default: "", trim: true },
  skills: { type: [String], default: [] },
  interests: { type: [String], default: [] },
  bio: { type: String, default: "", maxlength: 500 }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
