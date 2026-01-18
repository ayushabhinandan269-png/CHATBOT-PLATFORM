const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  chatWithAgent,
  getChatHistory,
} = require("../controllers/chatController");

/**
 * Send message to agent + save history
 * POST /api/chat
 */
router.post("/", auth, chatWithAgent);

/**
 * Fetch chat history for a project
 * GET /api/chat/:projectId
 */
router.get("/:projectId", auth, getChatHistory);

module.exports = router;
