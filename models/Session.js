import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  problemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem",
    required: true
  },
  users: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ],
  code: {
    type: String,
    default: ""
  },
  language: {
    type: String,
    default: "cpp"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Session", sessionSchema);
