const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  createProject,
  getProjects,
  updateProject,
} = require("../controllers/projectController");

/* CREATE AGENT */
router.post("/", auth, createProject);

/* GET ALL AGENTS */
router.get("/", auth, getProjects);

/* UPDATE AGENT (SYSTEM PROMPT / NAME) */
router.put("/:id", auth, updateProject);

module.exports = router;

