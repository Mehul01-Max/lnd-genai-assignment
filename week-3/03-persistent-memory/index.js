import "dotenv/config";
import express from "express";
import { connectDb } from "./db.js";
import { chat, listConversations, getMessages } from "./controllers/tutorController.js";
import { errorHandler } from "./utils/httpError.js";

const app = express();
app.use(express.json());

app.post("/api/tutor/chat", chat);
app.get("/api/conversations", listConversations);
app.get("/api/conversations/:id/messages", getMessages);

app.use(errorHandler);

const PORT = process.env.PORT || 4303;

await connectDb();
app.listen(PORT, () => console.log(`Persistent tutor API running on port ${PORT}`));
