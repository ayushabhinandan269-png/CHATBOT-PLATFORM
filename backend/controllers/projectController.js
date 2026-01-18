const Project = require("../models/Project");

/* CREATE PROJECT */
const createProject = async (req, res) => {
  try {
    const { name, systemPrompt } = req.body;

    if (!name || !systemPrompt) {
      return res.status(400).json({
        message: "Name and system prompt are required",
      });
    }

    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const project = await Project.create({
      name,
      systemPrompt,
      userId: req.userId,
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({
      message: err.message || "Failed to create project",
    });
  }
};

/* GET ALL PROJECTS */
const getProjects = async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const projects = await Project.find({ userId: req.userId });
    res.json(projects);
  } catch (err) {
    res.status(500).json({
      message: err.message || "Failed to fetch projects",
    });
  }
};

/* UPDATE PROJECT (SYSTEM PROMPT / NAME) */
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, systemPrompt } = req.body;

    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const project = await Project.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or access denied",
      });
    }

    if (name !== undefined) project.name = name;
    if (systemPrompt !== undefined)
      project.systemPrompt = systemPrompt;

    await project.save();

    res.json(project);
  } catch (err) {
    res.status(500).json({
      message: err.message || "Failed to update project",
    });
  }
};

module.exports = {
  createProject,
  getProjects,
  updateProject,
};

