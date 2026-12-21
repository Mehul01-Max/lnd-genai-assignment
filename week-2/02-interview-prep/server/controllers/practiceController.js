import PracticeSet from "../models/PracticeSet.js";
import AnswerReview from "../models/AnswerReview.js";
import { findProfile } from "./profileController.js";
import { generateQuestions, evaluateAnswer } from "../services/interviewService.js";
import { HttpError } from "../utils/httpError.js";

function requireText(value, name, max) {
  if (typeof value !== "string" || !value.trim()) throw new HttpError(400, `${name} is required`);
  if (value.length > max) throw new HttpError(400, `${name} is too long`);
  return value.trim();
}

export async function generatePractice(req, res) {
  const { profileId, questionCount } = req.body ?? {};
  if (!Number.isInteger(questionCount) || questionCount < 1 || questionCount > 10) {
    throw new HttpError(400, "questionCount must be a whole number from 1 to 10");
  }
  const profile = await findProfile(profileId);
  const questionsText = await generateQuestions(profile, questionCount);
  const set = await PracticeSet.create({ profileId: profile.id, questionCount, questionsText });
  res.status(201).json(set);
}

export async function reviewAnswer(req, res) {
  const question = requireText(req.body?.question, "question", 1000);
  const answer = requireText(req.body?.answer, "answer", 5000);
  const profile = await findProfile(req.body?.profileId);
  const feedback = await evaluateAnswer(profile, question, answer);
  const review = await AnswerReview.create({ profileId: profile.id, question, answer, feedback });
  res.status(201).json(review);
}
