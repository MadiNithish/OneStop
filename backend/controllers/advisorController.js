const { careers, colleges, learningPaths, higherStudies } = require("../data/advisorData");

const normalize = (value) => String(value || "").toLowerCase().trim();
const profileTerms = (user) => [...(user.skills || []), ...(user.interests || []), user.education || ""].map(normalize).filter(Boolean);

const getCareerRecommendations = (req, res) => {
  const terms = profileTerms(req.user);
  const results = careers.map(career => {
    const matchedSkills = career.skills.filter(skill => terms.some(term => term.includes(normalize(skill)) || normalize(skill).includes(term)));
    const matchedInterests = career.interests.filter(interest => terms.some(term => term.includes(normalize(interest)) || normalize(interest).includes(term)));
    const score = Math.min(100, Math.round((matchedSkills.length / career.skills.length) * 70 + (matchedInterests.length / career.interests.length) * 30));
    return { ...career, matchScore: score, matchedSkills, matchedInterests };
  }).sort((a, b) => b.matchScore - a.matchScore);
  res.json({ recommendations: results, hasProfileData: terms.length > 0, message: terms.length ? "Recommendations are based on your saved skills and interests." : "Add skills and interests to your profile to improve these suggestions." });
};

const getCollegeRecommendations = (req, res) => {
  const course = normalize(req.query.course || req.user.education);
  const location = normalize(req.query.location || req.user.location);
  const results = colleges.map(college => {
    const courseMatch = !course || college.courses.some(c => normalize(c).includes(course) || course.includes(normalize(c)));
    const locationMatch = !location || normalize(college.location).includes(location) || location.includes("telangana") && normalize(college.location).includes("telangana") || location.includes("hyderabad") && normalize(college.location).includes("hyderabad");
    return { ...college, matchScore: (courseMatch ? 60 : 0) + (locationMatch ? 40 : 0) };
  }).sort((a, b) => b.matchScore - a.matchScore);
  res.json({ recommendations: results, note: "These are discovery suggestions, not admissions guarantees. Verify eligibility, fees, deadlines and accreditation on each official college website." });
};

const getHigherStudyRecommendations = (req, res) => {
  const education = normalize(req.user.education);
  const terms = profileTerms(req.user);
  const results = higherStudies.map(program => {
    const matchedAreas = program.areas.filter(area => terms.some(term => term.includes(normalize(area)) || normalize(area).includes(term)));
    return { ...program, matchScore: Math.min(100, matchedAreas.length * 25), matchedAreas };
  }).sort((a, b) => b.matchScore - a.matchScore);
  res.json({ recommendations: results, note: "These are study-direction suggestions, not admission or eligibility decisions. Check each institution's current official requirements before applying.", hasProfileData: Boolean(education || terms.length) });
};

const getLearningPaths = (req, res) => {
  const terms = profileTerms(req.user);
  const results = learningPaths.map(path => {
    const matchedSkills = path.skills.filter(skill => terms.some(term => term.includes(normalize(skill)) || normalize(skill).includes(term)));
    return { ...path, matchScore: Math.min(100, Math.round((matchedSkills.length / path.skills.length) * 100)), matchedSkills };
  }).sort((a, b) => b.matchScore - a.matchScore);
  res.json({ learningPaths: results, message: terms.length ? "Suggested using your profile details." : "Complete your profile to receive more relevant learning suggestions." });
};

module.exports = { getCareerRecommendations, getCollegeRecommendations, getHigherStudyRecommendations, getLearningPaths };
