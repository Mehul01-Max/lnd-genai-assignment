import "dotenv/config";
import express from "express";
import { statelessChat, arrayChat, chat, clearChat } from "./controllers/tutorController.js";
import { errorHandler } from "./utils/httpError.js";

const app = express();
app.use(express.json());

app.post("/api/tutor/stateless", statelessChat);
app.post("/api/tutor/array-chat", arrayChat);
app.post("/api/tutor/chat", chat);
app.delete("/api/tutor/conversations/:id", clearChat);

app.use(errorHandler);

const PORT = process.env.PORT || 4301;

app.listen(PORT, () => console.log(`Tutor API running on port ${PORT}`));
