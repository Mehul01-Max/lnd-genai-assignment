const DAY = 24 * 60 * 60 * 1000;

function utcDay(date) {
  const d = new Date(date);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

export function countPlanDays(deadline, now = new Date()) {
  return Math.round((utcDay(deadline) - utcDay(now)) / DAY) + 1;
}

export function checkPlanDays(days) {
  if (days < 1) return "Deadline is in the past";
  if (days > 30) return "Plan cannot be longer than 30 days";
  return null;
}
