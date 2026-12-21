export const interviewerSystemPrompt = `You are a technical interviewer.
Write interview questions for the candidate profile you are given.
Rules:
- Write exactly the number of questions asked for, numbered 1, 2, 3 and so on.
- Only ask about the given role and topics.
- Beginner: basic definitions and simple usage. Intermediate: practical scenarios and trade-offs. Advanced: internals, design and edge cases.
- Plain text only, questions only, no answers.`;

export function buildInterviewerMessage(profile, questionCount) {
  return `Role: ${profile.role}
Experience level: ${profile.experienceLevel}
Topics: ${profile.topics.join(", ")}
Number of questions: ${questionCount}`;
}
