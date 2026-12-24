const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/authMiddleware");
const { getAdminOverview, getStudents } = require("../controllers/adminController");
router.use(protect, adminOnly);
router.get("/overview", getAdminOverview);
router.get("/students", getStudents);
module.exports = router;
