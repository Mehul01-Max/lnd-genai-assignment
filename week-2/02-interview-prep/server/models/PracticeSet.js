import mongoose from "mongoose";

const practiceSetSchema = new mongoose.Schema(
  {
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: "InterviewProfile", required: true },
    questionCount: { type: Number, required: true },
    questionsText: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model("PracticeSet", practiceSetSchema);
