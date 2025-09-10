import Problem from "../models/Problem.js";

export const submitSolution = async (req, res) => {
  try {
    const { problemId, solution } = req.body;

    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).json({ message: "Problem not found" });

    // For demo: just return success, real judge would run code
    res.json({ message: "Solution submitted", success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
