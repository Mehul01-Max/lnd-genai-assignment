import { generateText } from "./llm.js";
import { reviewerSystemPrompt, buildReviewerMessage } from "../prompts/reviewerPrompt.js";

export function generateDraftReview(rubric, submission) {
  return generateText([
    { role: "system", content: reviewerSystemPrompt },
    { role: "user", content: buildReviewerMessage(rubric, submission) },
  ]);
}
