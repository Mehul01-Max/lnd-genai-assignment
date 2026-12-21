import mongoose from "mongoose";
import InterviewProfile from "../models/InterviewProfile.js";
import AnswerReview from "../models/AnswerReview.js";
import { HttpError } from "../utils/httpError.js";

export async function findProfile(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, "Invalid profile id");
  const profile = await InterviewProfile.findById(id);
  if (!profile) throw new HttpError(404, "Profile not found");
  return profile;
}

export async function createProfile(req, res) {
  const { role, experienceLevel, topics } = req.body ?? {};
  if (!Array.isArray(topics) || !topics.some((t) => typeof t === "string" && t.trim())) {
    throw new HttpError(400, "topics must be a non-empty array");
  }
  const profile = await InterviewProfile.create({
    role,
    experienceLevel,
    topics: topics.filter((t) => typeof t === "string" && t.trim()).map((t) => t.trim()),
  });
  res.status(201).json(profile);
}

export async function listProfiles(req, res) {
  res.json(await InterviewProfile.find().sort({ createdAt: -1 }));
}

export async function listReviews(req, res) {
  const profile = await findProfile(req.params.id);
  res.json(await AnswerReview.find({ profileId: profile.id }).sort({ createdAt: -1 }));
}
