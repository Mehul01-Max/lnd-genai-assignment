import "dotenv/config";
import mongoose from "mongoose";
import { connectDb } from "./db.js";
import InterviewProfile from "./models/InterviewProfile.js";
import PracticeSet from "./models/PracticeSet.js";
import AnswerReview from "./models/AnswerReview.js";

await connectDb();
await Promise.all([InterviewProfile.deleteMany(), PracticeSet.deleteMany(), AnswerReview.deleteMany()]);
await InterviewProfile.create([
  { role: "Frontend Developer", experienceLevel: "Intermediate", topics: ["JavaScript", "React", "Browser APIs"] },
  { role: "Frontend Developer", experienceLevel: "Beginner", topics: ["JavaScript", "React", "Browser APIs"] },
  { role: "Frontend Developer", experienceLevel: "Advanced", topics: ["JavaScript", "React", "Browser APIs"] },
]);
console.log("Seeded 3 interview profiles");
await mongoose.disconnect();
