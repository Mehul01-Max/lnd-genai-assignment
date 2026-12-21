import mongoose from "mongoose";

const interviewProfileSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true, maxlength: 100 },
    experienceLevel: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], required: true },
    topics: {
      type: [String],
      validate: { validator: (v) => v.length > 0, message: "At least one topic is required" },
    },
  },
  { timestamps: true }
);

export default mongoose.model("InterviewProfile", interviewProfileSchema);
