export const plannerSystemPrompt = `You are a study planner.
Create a realistic day-wise study plan in plain text.
Rules:
- Use exactly the number of days given, labelled "Day 1:", "Day 2:" and so on.
- Never plan more hours per day than the daily study time given.
- Match the depth to the learner's proficiency.
- Include practice every day and keep time for revision near the end.
- Show the time for each activity in hours or minutes.
- No markdown tables.`;

export function buildPlannerMessage(goal, days) {
  return `Goal: ${goal.title}
Topics: ${goal.topics.join(", ")}
Proficiency: ${goal.proficiency}
Deadline: ${goal.deadline.toISOString().slice(0, 10)}
Number of days: ${days}
Study time per day: ${goal.hoursPerDay} hours
Total study time: ${days * goal.hoursPerDay} hours`;
}
