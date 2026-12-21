import Rubric from "../models/Rubric.js";
import Submission from "../models/Submission.js";
import { HttpError } from "../utils/httpError.js";
import { checkId, requireText } from "../utils/validate.js";

export async function createSubmission(req, res) {
  const { rubricId, projectName, summary, codeExcerpt = "" } = req.body ?? {};
  checkId(rubricId, "rubric");
  if (typeof codeExcerpt !== "string" || codeExcerpt.length > 10000) {
    throw new HttpError(400, "codeExcerpt must be text of at most 10000 characters");
  }
  const data = {
    rubricId,
    projectName: requireText(projectName, "projectName", 200),
    summary: requireText(summary, "summary", 5000),
    codeExcerpt,
  };
  if (!(await Rubric.exists({ _id: rubricId }))) throw new HttpError(404, "Rubric not found");
  res.status(201).json(await Submission.create(data));
}

export async function listSubmissions(req, res) {
  res.json(await Submission.find().populate("rubricId", "title").sort({ createdAt: -1 }));
}
