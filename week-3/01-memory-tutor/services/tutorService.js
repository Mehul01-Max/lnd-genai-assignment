import { generateText } from "./llm.js";
import { tutorSystemPrompt } from "../prompts/tutorPrompt.js";

export function askTutor(history, prompt, label) {
  return generateText(
    [{ role: "system", content: tutorSystemPrompt }, ...history, { role: "user", content: prompt }],
    label
  );
}
