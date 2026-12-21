import "dotenv/config";
import express from "express";
import { connectDb } from "./db.js";
import { createRubric, listRubrics } from "./controllers/rubricController.js";
import { createSubmission, listSubmissions } from "./controllers/submissionController.js";
import { createReview, listReviews, approveReview } from "./controllers/reviewController.js";
import { errorHandler } from "./utils/httpError.js";

const app = express();
app.use(express.json());

app.post("/api/rubrics", createRubric);
app.get("/api/rubrics", listRubrics);
app.post("/api/submissions", createSubmission);
app.get("/api/submissions", listSubmissions);
app.post("/api/submissions/:id/reviews", createReview);
app.get("/api/submissions/:id/reviews", listReviews);
app.patch("/api/reviews/:id/approve", approveReview);

app.use(errorHandler);

const PORT = process.env.PORT || 4203;

await connectDb();
app.listen(PORT, () => console.log(`Project reviewer API running on port ${PORT}`));
