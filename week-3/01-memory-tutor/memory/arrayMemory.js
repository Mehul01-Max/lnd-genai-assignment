const history = [];

export function getHistory() {
  return history;
}

export function saveTurn(prompt, response) {
  history.push({ role: "user", content: prompt }, { role: "assistant", content: response });
}
