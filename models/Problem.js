import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    inputFormat: { type: String },
    outputFormat: { type: String },
    sampleInput: { type: String },
    sampleOutput: { type: String },
    testCases: [
      {
        input: String,
        expectedOutput: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Problem", problemSchema);
