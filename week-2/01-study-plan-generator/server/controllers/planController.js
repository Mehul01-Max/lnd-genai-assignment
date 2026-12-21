import { randomUUID } from "node:crypto";
import StudyPlan from "../models/StudyPlan.js";
import { findGoal } from "./goalController.js";
import { countPlanDays, checkPlanDays } from "../utils/dates.js";
import { generatePlan } from "../services/plannerService.js";
import { HttpError } from "../utils/httpError.js";

function validDays(goal) {
  const days = countPlanDays(goal.deadline);
  const problem = checkPlanDays(days);
  if (problem) throw new HttpError(400, problem);
  return days;
}

export async function previewPlan(req, res) {
  const goal = await findGoal(req.body?.goalId);
  const days = validDays(goal);
  const generatedPlan = await generatePlan(goal, days);
  res.json({
    goalId: goal.id,
    days,
    availableHours: days * goal.hoursPerDay,
    goalVersion: goal.updatedAt.toISOString(),
    previewId: randomUUID(),
    generatedPlan,
  });
}

export async function confirmPlan(req, res) {
  const { goalId, goalVersion, generatedPlan, previewId } = req.body ?? {};
  if (typeof goalVersion !== "string" || !goalVersion) throw new HttpError(400, "goalVersion is required");
  if (typeof generatedPlan !== "string" || !generatedPlan.trim()) throw new HttpError(400, "generatedPlan is required");
  if (generatedPlan.length > 50000) throw new HttpError(400, "generatedPlan is longer than 50000 characters");

  const goal = await findGoal(goalId);
  if (goal.updatedAt.toISOString() !== goalVersion) {
    throw new HttpError(409, "Goal changed after preview, please generate a new preview");
  }
  validDays(goal);

  if (previewId && (await StudyPlan.exists({ previewId }))) {
    throw new HttpError(409, "This preview was already confirmed");
  }

  const plan = await StudyPlan.create({ goalId: goal.id, generatedPlan: generatedPlan.trim(), source: "ai", previewId });
  res.status(201).json(plan);
}

export async function listPlans(req, res) {
  const filter = req.query.goalId ? { goalId: (await findGoal(req.query.goalId)).id } : {};
  res.json(await StudyPlan.find(filter).sort({ createdAt: -1 }));
}
