const Skill = require('../models/Skill');

// @desc    Create a new skill listing
// @route   POST /api/v1/skills
exports.createSkill = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;
    if (!title || !description || !category) {
      return res.status(400).json({ success: false, message: 'Please provide all fields' });
    }
    
    
    const skill = await Skill.create({ mentor: req.user._id, title, description, category });
    
    res.status(201).json({ success: true, data: skill });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all skills
// @route   GET /api/v1/skills
exports.getSkills = async (req, res,next) => {
  try {
    let query = {};
    if (req.query.category) query.category = req.query.category;
    if (req.query.search) query.title = { $regex: req.query.search, $options: 'i' };

    const skills = await Skill.find(query).populate('mentor', 'name email');
    res.json({ success: true, count: skills.length, data: skills });
  } catch (error) {
    next(error); // <-- Passes the error down directly to errorMiddleware.js
  }
};


exports.getSkillById = async (req, res, next) => {
    try {
        const skill = await Skill.findById(req.params.id).populate('mentor', 'name');

        if (!skill) {
            return res.status(404).json({ success: false, message: 'Skill not found' });
        }

        res.status(200).json({ success: true, data: skill });
    } catch (error) {
        next(error);
    }
};
exports.getMySkills = async (req, res, next) => {
    try {
        // Find skills specifically created by this user
        const skills = await Skill.find({ mentor: req.user.id });
        res.status(200).json({ success: true, data: skills });
    } catch (error) {
        next(error);
    }
};
// @desc    Delete a skill listing
// @route   DELETE /api/v1/skills/:id
exports.deleteSkill = async (req, res, next) => {
    try {
        const skill = await Skill.findById(req.params.id);

        if (!skill) {
            return res.status(404).json({ success: false, message: 'Skill not found' });
        }

        // Security Check: Ensure the logged-in user is the mentor who created the skill
        // Note: Compare using .toString() because req.user.id is a string, skill.mentor is an ObjectId
        if (skill.mentor.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized to delete this skill' });
        }

        await skill.deleteOne();

        res.status(200).json({ success: true, message: 'Skill deleted successfully' });
    } catch (error) {
        next(error);
    }
};