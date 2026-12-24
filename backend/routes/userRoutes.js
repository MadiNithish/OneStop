const router = require("express").Router();
const { registerUser, loginUser, getUserProfile, updateUserProfile, deleteUserAccount } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);
router.delete("/profile", protect, deleteUserAccount);
module.exports = router;
