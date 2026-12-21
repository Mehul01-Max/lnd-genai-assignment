import { HttpError } from "./httpError.js";

const ID_PATTERN = /^[A-Za-z0-9_-]{1,100}$/;

export function checkConversationId(id) {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new HttpError(400, "conversationId must be 1-100 letters, digits, hyphens or underscores");
  }
  return id;
}

export function checkPrompt(prompt) {
  if (typeof prompt !== "string" || !prompt.trim()) throw new HttpError(400, "A non-empty prompt is required");
  if (prompt.length > 4000) throw new HttpError(400, "prompt must be at most 4000 characters");
  return prompt.trim();
}
