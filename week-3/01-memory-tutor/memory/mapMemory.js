const conversations = new Map();

export function getHistory(conversationId) {
  return conversations.get(conversationId) ?? [];
}

export function saveTurn(conversationId, prompt, response) {
  const history = getHistory(conversationId);
  conversations.set(conversationId, [
    ...history,
    { role: "user", content: prompt },
    { role: "assistant", content: response },
  ]);
}

export function clearConversation(conversationId) {
  conversations.delete(conversationId);
}
