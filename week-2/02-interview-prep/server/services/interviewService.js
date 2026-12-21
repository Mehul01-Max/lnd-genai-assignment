import { generateText } from "./llm.js";
import { interviewerSystemPrompt, buildInterviewerMessage } from "../prompts/interviewerPrompt.js";
import { evaluatorSystemPrompt, buildEvaluatorMessage } from "../prompts/evaluatorPrompt.js";

export function generateQuestions(profile, questionCount) {
  return generateText([
    { role: "system", content: interviewerSystemPrompt },
    { role: "user", content: buildInterviewerMessage(profile, questionCount) },
  ]);
}

export function evaluateAnswer(profile, question, answer) {
  return generateText([
    { role: "system", content: evaluatorSystemPrompt },
    { role: "user", content: buildEvaluatorMessage(profile, question, answer) },
  ]);
}
