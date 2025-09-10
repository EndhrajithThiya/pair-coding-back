import express from "express";
import Session from "../models/Session.js";

const router = express.Router();

// Create new session
router.post("/", async (req, res) => {
  try {
    const { problemId, userId } = req.body;
    let session = new Session({ problemId, users: [userId] });
    await session.save();
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Join existing session
router.post("/:id/join", async (req, res) => {
  try {
    const { userId } = req.body;
    let session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: "Session not found" });

    if (!session.users.includes(userId)) {
      session.users.push(userId);
      await session.save();
    }
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
