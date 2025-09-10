import express from "express";
import { getProblems, getProblemById } from "../controllers/problemController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// all problems (list)
router.get("/", protect, getProblems);

// single problem (detail page)
router.get("/:id", protect, getProblemById);

export default router;
