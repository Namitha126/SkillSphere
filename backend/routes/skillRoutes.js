const express = require("express");
const router = express.Router();

const {
  getSkills,
  createSkill,
  getSkillById,
  deleteSkill,
} = require("../controllers/skillController");

const { protect } = require("../middleware/authMiddleware");

// GET all skills
// POST create skill
router
  .route("/")
  .get(getSkills)
  .post(protect, createSkill);

// GET one skill
// DELETE one skill
router
  .route("/:id")
  .get(getSkillById)
  .delete(protect, deleteSkill);

module.exports = router;