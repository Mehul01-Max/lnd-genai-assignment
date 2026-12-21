import Rubric from "../models/Rubric.js";
import { HttpError } from "../utils/httpError.js";
import { requireText } from "../utils/validate.js";

export async function createRubric(req, res) {
  const { title, criteria, assignmentInstructions } = req.body ?? {};
  if (!Array.isArray(criteria) || criteria.length === 0) throw new HttpError(400, "criteria must be a non-empty array");
  const rubric = await Rubric.create({
    title: requireText(title, "title", 200),
    criteria: criteria.map((c) => ({
      name: requireText(c?.name, "criterion name", 100),
      description: requireText(c?.description, "criterion description", 1000),
    })),
    assignmentInstructions: requireText(assignmentInstructions, "assignmentInstructions", 5000),
  });
  res.status(201).json(rubric);
}

export async function listRubrics(req, res) {
  res.json(await Rubric.find().sort({ createdAt: -1 }));
}
