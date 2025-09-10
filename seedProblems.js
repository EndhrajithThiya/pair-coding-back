import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "./models/Problem.js";

dotenv.config();

const problems = [
  {
    title: "Sum of Two Numbers",
    description: "Given two integers, return their sum.",
    inputFormat: "Two integers a, b",
    outputFormat: "One integer (sum)",
    sampleInput: "3 5",
    sampleOutput: "8",
    testCases: [
      { input: "2 4", expectedOutput: "6" },
      { input: "10 20", expectedOutput: "30" },
    ],
  },
  {
    title: "Factorial",
    description: "Given an integer n, return n! (factorial).",
    inputFormat: "One integer n",
    outputFormat: "One integer",
    sampleInput: "5",
    sampleOutput: "120",
    testCases: [
      { input: "4", expectedOutput: "24" },
      { input: "6", expectedOutput: "720" },
    ],
  },
  // add 3 more problems here...
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      ssl: true,
      tlsAllowInvalidCertificates: true, // Fix SSL/TLS issue on Windows
    });

    await Problem.deleteMany({});
    await Problem.insertMany(problems);

    console.log("✅ Problems seeded");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
