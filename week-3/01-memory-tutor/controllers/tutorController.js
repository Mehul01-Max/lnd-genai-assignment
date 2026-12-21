import * as arrayMemory from "../memory/arrayMemory.js";
import * as mapMemory from "../memory/mapMemory.js";
import { askTutor } from "../services/tutorService.js";
import { checkConversationId, checkPrompt } from "../utils/validate.js";

export async function statelessChat(req, res) {
  const prompt = checkPrompt(req.body?.prompt);
  const response = await askTutor([], prompt, "stateless");
  res.json({ response });
}

export async function arrayChat(req, res) {
  const prompt = checkPrompt(req.body?.prompt);
  const response = await askTutor(arrayMemory.getHistory(), prompt, "global array");
  arrayMemory.saveTurn(prompt, response);
  res.json({ response });
}

export async function chat(req, res) {
  const conversationId = checkConversationId(req.body?.conversationId);
  const prompt = checkPrompt(req.body?.prompt);
  const response = await askTutor(mapMemory.getHistory(conversationId), prompt, `map ${conversationId}`);
  mapMemory.saveTurn(conversationId, prompt, response);
  res.json({ conversationId, response });
}

export function clearChat(req, res) {
  mapMemory.clearConversation(checkConversationId(req.params.id));
  res.status(204).end();
}
