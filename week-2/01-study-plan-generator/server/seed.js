import "dotenv/config";
import mongoose from "mongoose";
import { connectDb } from "./db.js";
import StudyGoal from "./models/StudyGoal.js";
import StudyPlan from "./models/StudyPlan.js";

const day = 24 * 60 * 60 * 1000;
const inDays = (n) => new Date(Date.now() + n * day);

await connectDb();
await StudyGoal.deleteMany();
await StudyPlan.deleteMany();
await StudyGoal.create([
  { title: "Learn React", topics: ["Hooks", "Routing", "Redux"], deadline: inDays(4), hoursPerDay: 1.5, proficiency: "Beginner" },
  { title: "JavaScript revision", topics: ["Closures", "Promises"], deadline: inDays(0), hoursPerDay: 2, proficiency: "Intermediate" },
  { title: "Old Node goal", topics: ["Express"], deadline: inDays(-2), hoursPerDay: 1, proficiency: "Beginner" },
  { title: "Long DSA goal", topics: ["Arrays", "Graphs"], deadline: inDays(45), hoursPerDay: 2, proficiency: "Advanced" },
]);
console.log("Seeded 4 study goals");
await mongoose.disconnect();
