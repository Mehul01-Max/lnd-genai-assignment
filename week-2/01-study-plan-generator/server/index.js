import "dotenv/config";
import express from "express";
import { connectDb } from "./db.js";
import { listGoals, createGoal, updateGoal } from "./controllers/goalController.js";
import { previewPlan, confirmPlan, listPlans } from "./controllers/planController.js";
import { errorHandler } from "./utils/httpError.js";

const app = express();
app.use(express.json());

app.get("/api/goals", listGoals);
app.post("/api/goals", createGoal);
app.put("/api/goals/:id", updateGoal);
app.get("/api/plans", listPlans);
app.post("/api/plans/preview", previewPlan);
app.post("/api/plans/confirm", confirmPlan);

app.use(errorHandler);

const PORT = process.env.PORT || 4201;

await connectDb();
app.listen(PORT, () => console.log(`Study plan API running on port ${PORT}`));
