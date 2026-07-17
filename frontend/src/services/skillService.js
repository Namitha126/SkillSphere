import api from './api';

/**
 * Fetch all available skills/courses from the catalog
 * @returns {Promise<Object>} Backend response containing skills array
 */
const getAllSkills = async () => {
  try {
    const response = await api.get('/skills');
    return response.data;
  } catch (error) {
    console.error("🔴 Error fetching skills list:", error.response?.data || error.message);
    throw error;
  }
};

/**
 * Fetch detailed information for a single specific skill/course
 * @param {string} skillId - The unique database ID or slug of the skill
 * @returns {Promise<Object>} Backend response containing skill details object
 */
const getSkillDetails = async (skillId) => {
  try {
    const response = await api.get(`/skills/${skillId}`);
    return response.data;
  } catch (error) {
    console.error(`🔴 Error fetching details for skill ID ${skillId}:`, error.response?.data || error.message);
    throw error;
  }
};

/**
 * Create/Post a new skill listing (e.g., when a mentor lists a new course)
 * @param {Object} skillData - The payload containing skill title, description, details, etc.
 * @returns {Promise<Object>} Backend response containing the created skill document
 */
const createSkill = async (skillData) => {
  try {
    const response = await api.post('/skills', skillData);
    return response.data;
  } catch (error) {
    console.error("🔴 Error creating new skill:", error.response?.data || error.message);
    throw error;
  }
};
/**
 * Delete a skill
 * @param {string} skillId
 * @returns {Promise<Object>}
 */
const deleteSkill = async (skillId) => {
  try {
    const response = await api.delete(`/skills/${skillId}`);
    return response.data;
  } catch (error) {
    console.error(
      "🔴 Error deleting skill:",
      error.response?.data || error.message
    );
    throw error;
  }
};
const skillService = {
  getAllSkills,
  getSkillDetails,
  createSkill,
  deleteSkill,
};

export default skillService;