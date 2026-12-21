import * as memory from "../memory/mongoMemory.js";
import { askTutor } from "../services/tutorService.js";
import { checkConversationId, checkPrompt } from "../utils/validate.js";
import { HttpError } from "../utils/httpError.js";

export async function chat(req, res) {
  const conversationId = checkConversationId(req.body?.conversationId);
  const prompt = checkPrompt(req.body?.prompt);
  const history = await memory.getHistory(conversationId);
  const response = await askTutor(history, prompt, `mongo ${conversationId}`);
  await memory.saveTurn(conversationId, prompt, response);
  res.json({ conversationId, response });
}

export async function listConversations(req, res) {
  res.json(await memory.listConversations());
}

export async function getMessages(req, res) {
  const conversationId = checkConversationId(req.params.id);
  if (!(await memory.conversationExists(conversationId))) throw new HttpError(404, "Conversation not found");
  res.json({ conversationId, messages: await memory.getHistory(conversationId) });
}
