import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
    problem: { type: mongoose.Schema.Types.ObjectId, ref: "Problem" },
    code: { type: String, required: true },
    language: { type: String, required: true },
    verdict: { type: String, enum: ["Accepted", "Wrong Answer", "Runtime Error"], default: "Wrong Answer" },
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
