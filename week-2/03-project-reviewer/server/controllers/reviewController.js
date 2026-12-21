import Rubric from "../models/Rubric.js";
import Submission from "../models/Submission.js";
import Review from "../models/Review.js";
import { HttpError } from "../utils/httpError.js";
import { checkId, requireText } from "../utils/validate.js";
import { generateDraftReview } from "../services/reviewService.js";

async function findSubmission(id) {
  checkId(id, "submission");
  const submission = await Submission.findById(id);
  if (!submission) throw new HttpError(404, "Submission not found");
  return submission;
}

export async function createReview(req, res) {
  const submission = await findSubmission(req.params.id);
  const rubric = await Rubric.findById(submission.rubricId);
  if (!rubric) throw new HttpError(404, "Rubric not found");
  const draftFeedback = await generateDraftReview(rubric, submission);
  const review = await Review.create({ submissionId: submission.id, draftFeedback });
  res.status(201).json(review);
}

export async function listReviews(req, res) {
  const submission = await findSubmission(req.params.id);
  res.json(await Review.find({ submissionId: submission.id }).sort({ createdAt: -1 }));
}

export async function approveReview(req, res) {
  checkId(req.params.id, "review");
  const finalFeedback = requireText(req.body?.finalFeedback, "finalFeedback", 20000);
  const review = await Review.findById(req.params.id);
  if (!review) throw new HttpError(404, "Review not found");
  if (review.status === "approved") throw new HttpError(409, "Review is already approved");
  review.finalFeedback = finalFeedback;
  review.status = "approved";
  await review.save();
  await Submission.updateOne({ _id: review.submissionId }, { status: "reviewed" });
  res.json(review);
}
