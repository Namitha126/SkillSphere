/**
 * SkillSphere Utility Helper Functions
 */

/**
 * Format raw string arrays into capitalization or clean comma-separated text
 * Example: ["react", "node"] -> "React, Node"
 * @param {Array<string>} skillsArray 
 * @returns {string}
 */
export const formatSkillsList = (skillsArray) => {
  if (!skillsArray || !Array.isArray(skillsArray) || skillsArray.length === 0) {
    return "None listed";
  }
  return skillsArray
    .map(skill => skill.trim())
    .map(skill => skill.charAt(0).toUpperCase() + skill.slice(1))
    .join(", ");
};

/**
 * Clean up comma-separated user inputs into structured arrays
 * Useful for handling text input fields for skills
 * @param {string} inputString 
 * @returns {Array<string>}
 */
export const parseInputToSkillsArray = (inputString) => {
  if (!inputString || typeof inputString !== "string") return [];
  return inputString
    .split(",")
    .map(skill => skill.trim())
    .filter(Boolean); // Removes empty strings from consecutive commas
};

/**
 * Format MongoDB/ISO dates into readable UI presentations
 * Example: 2026-07-10T06:00:00.000Z -> "July 10, 2026"
 * @param {string|Date} dateString 
 * @returns {string}
 */
export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

/**
 * Truncate long paragraph descriptions for course snippet/cards
 * @param {string} text 
 * @param {number} maxLength 
 * @returns {string}
 */
export const truncateText = (text, maxLength = 120) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

/**
 * Extract initial characters from a name for placeholder avatars
 * Example: "John Doe" -> "JD"
 * @param {string} name 
 * @returns {string}
 */
export const getNameInitials = (name) => {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};