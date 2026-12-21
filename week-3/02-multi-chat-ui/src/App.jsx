import { useState } from "react";
import { api } from "./api.js";

function createChat() {
  return { id: crypto.randomUUID(), title: "New chat", messages: [] };
}

export default function App() {
  const [chats, setChats] = useState(() => {
    const first = createChat();
    return { [first.id]: first };
  });
  const [activeId, setActiveId] = useState(() => Object.keys(chats)[0]);
  const [prompt, setPrompt] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const activeChat = chats[activeId];

  function newChat() {
    const chat = createChat();
    setChats((all) => ({ ...all, [chat.id]: chat }));
    setActiveId(chat.id);
    setError("");
  }

  function selectChat(id) {
    setActiveId(id);
    setError("");
  }

  function addMessage(chatId, message) {
    setChats((all) => {
      const chat = all[chatId];
      const title = chat.messages.length === 0 ? message.content.slice(0, 40) : chat.title;
      return { ...all, [chatId]: { ...chat, title, messages: [...chat.messages, message] } };
    });
  }

  async function send(e) {
    e.preventDefault();
    const text = prompt.trim();
    if (!text) {
      setError("Please type a message");
      return;
    }
    const chatId = activeId;
    setPending(true);
    setError("");
    try {
      const data = await api("/api/tutor/chat", { method: "POST", body: { conversationId: chatId, prompt: text } });
      addMessage(chatId, { role: "user", content: text });
      addMessage(chatId, { role: "assistant", content: data.response });
      setPrompt("");
    } catch (err) {
      setError(`Message not sent: ${err.message}`);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="app">
      <div className="sidebar">
        <button className="new" onClick={newChat} disabled={pending}>+ New Chat</button>
        {Object.values(chats).map((chat) => (
          <button
            key={chat.id}
            className={`chat-item ${chat.id === activeId ? "active" : ""}`}
            onClick={() => selectChat(chat.id)}
            disabled={pending}
          >
            {chat.title}
            <small>{chat.id.slice(0, 8)}</small>
          </button>
        ))}
      </div>
      <div className="main">
        <div className="header">Conversation ID: {activeId}</div>
        <div className="messages">
          {activeChat.messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>{m.content}</div>
          ))}
        </div>
        {pending && <p className="muted">Tutor is thinking...</p>}
        {error && <p className="error">{error}</p>}
        <form className="form" onSubmit={send}>
          <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the tutor..." disabled={pending} />
          <button disabled={pending}>Send</button>
        </form>
      </div>
    </div>
  );
}
