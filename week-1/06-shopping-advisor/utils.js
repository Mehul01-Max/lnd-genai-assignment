export function extractText(content) {
  if (typeof content === "string") {
    return content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part.text ?? ""))
      .join("")
      .trim();
  }

  return "";
}

export function logToolCalls(messages) {
  for (const message of messages) {
    for (const call of message.tool_calls ?? []) {
      console.log("Tool called:", call.name, JSON.stringify(call.args));
    }
  }
}
