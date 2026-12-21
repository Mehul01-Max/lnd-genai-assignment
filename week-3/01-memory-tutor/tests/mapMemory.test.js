import test from "node:test";
import assert from "node:assert";
import { getHistory, saveTurn, clearConversation } from "../memory/mapMemory.js";

test("unknown id has empty history", () => {
  assert.deepEqual(getHistory("new-chat"), []);
});

test("turns are saved per conversation", () => {
  saveTurn("a", "I like JavaScript", "Great");
  saveTurn("b", "I like Python", "Nice");
  assert.equal(getHistory("a").length, 2);
  assert.equal(getHistory("a")[0].content, "I like JavaScript");
  assert.equal(getHistory("b")[0].content, "I like Python");
});

test("clearing one conversation keeps the other", () => {
  clearConversation("a");
  assert.deepEqual(getHistory("a"), []);
  assert.equal(getHistory("b").length, 2);
});
