import "dotenv/config";
import { ChatGoogle } from "@langchain/google";
import { HttpError } from "../utils/httpError.js";

const model = new ChatGoogle({
  model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.3,
});

function toText(content) {
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content.map((part) => (typeof part === "string" ? part : part.text ?? "")).join("").trim();
  }
  return "";
}

export async function generateText(messages, label = "model") {
  console.log(`\n[${label}] model input (${messages.length} messages):`);
  for (const m of messages) console.log(`  ${m.role}: ${m.content.slice(0, 70).replace(/\n/g, " ")}`);
  let result;
  try {
    result = await model.invoke(messages);
  } catch (error) {
    console.error("Model call failed:", error.message);
    throw new HttpError(502, "AI service failed");
  }
  const text = toText(result.content);
  if (!text) throw new HttpError(502, "AI service returned an empty answer");
  return text;
}
