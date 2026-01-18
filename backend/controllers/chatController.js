const mongoose = require("mongoose");
const Project = require("../models/Project");
const Message = require("../models/Message");
const { getChatResponse } = require("../services/chatService");

/**
 * SEND MESSAGE + SAVE HISTORY
 */
const chatWithAgent = async (req, res) => {
  try {
    const { projectId, message } = req.body;

    // 🔹 Basic validation
    if (!projectId || !message) {
      return res.status(400).json({
        message: "projectId and message are required",
      });
    }

    // 🔹 Validate MongoDB ObjectId (FIXES CastError)
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        message: "Invalid projectId",
      });
    }

    // 🔹 Auth safety
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized: userId missing",
      });
    }

    // 🔹 Debug logs (safe for dev)
    console.log("CHAT REQUEST");
    console.log("User:", req.userId);
    console.log("Project:", projectId);
    console.log("Message:", message);

    // 🔹 Ensure project belongs to user
    const project = await Project.findOne({
      _id: projectId,
      userId: req.userId,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or access denied",
      });
    }

    // 🔹 Save user message
    await Message.create({
      projectId,
      userId: req.userId,
      role: "user",
      text: message,
    });

    // 🔹 Call AI service
    const reply = await getChatResponse(
      project.systemPrompt,
      message
    );

    // 🔹 Save assistant message
    await Message.create({
      projectId,
      userId: req.userId,
      role: "assistant",
      text: reply,
    });

    // 🔹 Send reply to frontend
    res.json({ reply });
  } catch (err) {
    console.error("CHAT CONTROLLER ERROR:", err);

    res.status(500).json({
      message: err.message || "Chat failed",
    });
  }
};

/**
 * FETCH CHAT HISTORY
 */
const getChatHistory = async (req, res) => {
  try {
    const { projectId } = req.params;

    // 🔹 Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        message: "Invalid projectId",
      });
    }

    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const messages = await Message.find({
      projectId,
      userId: req.userId,
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    console.error("FETCH CHAT HISTORY ERROR:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch chat history",
    });
  }
};

module.exports = {
  chatWithAgent,
  getChatHistory,
};



