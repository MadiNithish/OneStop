const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const { getCareerRecommendations, getCollegeRecommendations, getHigherStudyRecommendations, getLearningPaths } = require("../controllers/advisorController");
router.use(protect);
router.get("/careers", getCareerRecommendations);
router.get("/colleges", getCollegeRecommendations);
router.get("/higher-studies", getHigherStudyRecommendations);
router.get("/learning-paths", getLearningPaths);
module.exports = router;
