/**
 * SkillSphere Frontend Application Constants
 */

// Application Info
export const APP_NAME = "SkillSphere";
export const APP_SLOGAN = "Connect, Teach, and Learn Cleanly";

// API Versioned Routing Base (Fallback state configuration)
export const DEFAULT_API_PORT = 5000;
export const API_VERSION_PREFIX = "/api/v1";

// Course & Skill Level Definitions
export const SKILL_LEVELS = {
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
};

// Default Fallback Course / Dashboard Statistics 
// Used when syncing or awaiting live backend stream calculations
export const FALLBACK_STATS = {
  TOTAL_SKILLS: 12,
  ACTIVE_STUDENTS: 320,
  MENTORS_ONLINE: 45,
  TOTAL_REVIEWS: 214,
  AVERAGE_RATING: 4.9,
};

// Static Content Arrays (What You'll Learn placeholders)
export const REACT_COURSE_LEARNING_POINTS = [
  "Build reusable React Components",
  "Understand JSX and Props",
  "Work with React Hooks",
  "React Router Navigation",
  "API Integration using Axios",
  "State Management",
  "Form Handling & Validation",
  "Deploy React Applications",
];

// Core Course Prerequisite Layout Placeholders
export const REACT_COURSE_PREREQUISITES = [
  "Basic HTML",
  "Basic CSS",
  "JavaScript Fundamentals",
  "Problem Solving Skills",
];

// Simple Local Storage Keys to prevent typo bugs across files
export const STORAGE_KEYS = {
  USER_DATA: "user",
  AUTH_TOKEN: "token",
};