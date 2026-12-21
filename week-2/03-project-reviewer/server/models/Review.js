import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    submissionId: { type: mongoose.Schema.Types.ObjectId, ref: "Submission", required: true },
    draftFeedback: { type: String, required: true },
    finalFeedback: { type: String },
    status: { type: String, enum: ["draft", "approved"], default: "draft" },
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);
