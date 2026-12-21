import mongoose from "mongoose";
import StudyGoal from "../models/StudyGoal.js";
import { HttpError } from "../utils/httpError.js";

export async function findGoal(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, "Invalid goal id");
  const goal = await StudyGoal.findById(id);
  if (!goal) throw new HttpError(404, "Goal not found");
  return goal;
}

export async function listGoals(req, res) {
  res.json(await StudyGoal.find().sort({ createdAt: -1 }));
}

export async function createGoal(req, res) {
  res.status(201).json(await StudyGoal.create(req.body));
}

export async function updateGoal(req, res) {
  const goal = await findGoal(req.params.id);
  goal.set(req.body);
  res.json(await goal.save());
}
