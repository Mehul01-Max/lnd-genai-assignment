import mongoose from "mongoose";

const studyPlanSchema = new mongoose.Schema(
  {
    goalId: { type: mongoose.Schema.Types.ObjectId, ref: "StudyGoal", required: true },
    generatedPlan: { type: String, required: true, maxlength: 50000 },
    source: { type: String, enum: ["ai", "manual"], default: "ai" },
    previewId: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

export default mongoose.model("StudyPlan", studyPlanSchema);
