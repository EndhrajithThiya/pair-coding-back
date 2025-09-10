
import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
  {
    teamName: { type: String, required: true, unique: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // 2 users per team
    solvedCount: { type: Number, default: 0 }, // leaderboard
  },
  { timestamps: true }
);

export default mongoose.model("Team", teamSchema);
