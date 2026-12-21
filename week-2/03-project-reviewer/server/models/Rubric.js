import mongoose from "mongoose";

const criterionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const rubricSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    criteria: {
      type: [criterionSchema],
      validate: { validator: (v) => v.length > 0, message: "At least one criterion is required" },
    },
    assignmentInstructions: { type: String, required: true, maxlength: 5000 },
  },
  { timestamps: true }
);

export default mongoose.model("Rubric", rubricSchema);
