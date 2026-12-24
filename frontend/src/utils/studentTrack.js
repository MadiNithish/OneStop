export function getStudentTrack(user) {
  const goal = user?.currentGoal || "";
  const stage = user?.educationStage || "";

  // A student's explicit goal takes priority over their education stage.
  if (goal === "find_job") return "career";
  if (goal === "higher_studies") return "higher-studies";
  if (goal === "continue_education") return "colleges";
  if (goal === "improve_skills") return "learning";

  // Sensible defaults when a student has not selected a goal yet.
  if (stage === "graduate") return "higher-studies";
  if (stage === "undergraduate" || stage === "school") return "colleges";
  return "setup";
}

export const trackDetails = {
  career: { title: "Career and job readiness", description: "Explore career roles that match your skills and interests.", path: "/careers", action: "Explore career matches" },
  "higher-studies": { title: "Higher education", description: "Explore postgraduate degrees and specialist study options.", path: "/higher-studies", action: "Explore higher studies" },
  colleges: { title: "College recommendations", description: "Explore colleges and courses for your next education step.", path: "/colleges", action: "Explore colleges" },
  learning: { title: "Skill development", description: "Build a structured roadmap around the skills you want to improve.", path: "/learning-paths", action: "Explore learning paths" },
  setup: { title: "Personalize your journey", description: "Tell us your education stage and current goal to see relevant recommendations.", path: "/profile", action: "Set up my profile" },
};
