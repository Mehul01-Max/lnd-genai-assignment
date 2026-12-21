import "dotenv/config";
import express from "express";
import { connectDb } from "./db.js";
import { createProfile, listProfiles, listReviews } from "./controllers/profileController.js";
import { generatePractice, reviewAnswer } from "./controllers/practiceController.js";
import { errorHandler } from "./utils/httpError.js";

const app = express();
app.use(express.json());

app.post("/api/profiles", createProfile);
app.get("/api/profiles", listProfiles);
app.get("/api/profiles/:id/reviews", listReviews);
app.post("/api/practice/generate", generatePractice);
app.post("/api/practice/review", reviewAnswer);

app.use(errorHandler);

const PORT = process.env.PORT || 4202;

await connectDb();
app.listen(PORT, () => console.log(`Interview prep API running on port ${PORT}`));
