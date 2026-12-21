import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

export async function getHistory(conversationId) {
  const messages = await Message.find({ conversationId })
    .sort({ createdAt: 1, _id: 1 })
    .select({ role: 1, content: 1, _id: 0 })
    .lean();
  return messages.map((m) => ({ role: m.role, content: m.content }));
}

export async function saveTurn(conversationId, prompt, response) {
  await Conversation.updateOne(
    { _id: conversationId },
    { $setOnInsert: { title: prompt.slice(0, 100) } },
    { upsert: true }
  );
  const now = Date.now();
  await Message.insertMany([
    { conversationId, role: "user", content: prompt, createdAt: new Date(now) },
    { conversationId, role: "assistant", content: response, createdAt: new Date(now + 1) },
  ]);
}

export async function listConversations() {
  const conversations = await Conversation.find().sort({ updatedAt: -1 }).lean();
  return conversations.map((c) => ({ id: c._id, title: c.title, updatedAt: c.updatedAt }));
}

export function conversationExists(conversationId) {
  return Conversation.exists({ _id: conversationId });
}
