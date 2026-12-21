import { generateText } from "./llm.js";
import { plannerSystemPrompt, buildPlannerMessage } from "../prompts/plannerPrompt.js";

export function generatePlan(goal, days) {
  return generateText([
    { role: "system", content: plannerSystemPrompt },
    { role: "user", content: buildPlannerMessage(goal, days) },
  ]);
}
