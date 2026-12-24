const User = require("../models/User");
const getAdminOverview = async (req, res) => {
  const [totalStudents, totalAdmins, recentUsers] = await Promise.all([
    User.countDocuments({ role: "student" }),
    User.countDocuments({ role: "admin" }),
    User.find().select("name email role createdAt education").sort({ createdAt: -1 }).limit(10)
  ]);
  res.json({ stats: { totalStudents, totalAdmins }, recentUsers });
};
const getStudents = async (req, res) => {
  const students = await User.find({ role: "student" }).select("-password").sort({ createdAt: -1 }).limit(200);
  res.json({ students });
};
module.exports = { getAdminOverview, getStudents };
