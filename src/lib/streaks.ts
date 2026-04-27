export default function calculateCurrentStreak(completions: string[], today: string = new Date().toISOString().split('T')[0]): number {
  if (!completions || completions.length === 0) return 0;

  // Remove duplicates and sort
  const uniqueSorted = [...new Set(completions)]
    .sort((a, b) => a.localeCompare(b));

  // Check if today is completed
  if (!uniqueSorted.includes(today)) {
    return 0;
  }

  let streak = 1;
  const currentDate = new Date(today);

  // Count backwards
  while (true) {
    currentDate.setDate(currentDate.getDate() - 1);
    const prevDateStr = currentDate.toISOString().split('T')[0];

    if (uniqueSorted.includes(prevDateStr)) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}