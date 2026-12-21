import mongoose from "mongoose";

const studyGoalSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    topics: { type: [String], required: true },
    deadline: { type: Date, required: true },
    hoursPerDay: { type: Number, required: true, min: 0.5, max: 12 },
    proficiency: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], required: true },
  },
  { timestamps: true }
);

export default mongoose.model("StudyGoal", studyGoalSchema);
