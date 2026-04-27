import type { Habit } from '@/types/habit';

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  const currentCompletions = [...habit.completions]; // copy array

  const index = currentCompletions.indexOf(date);

  if (index !== -1) {
    // Remove if exists
    currentCompletions.splice(index, 1);
  } else {
    // Add if not exists
    currentCompletions.push(date);
  }

  // Remove any duplicates (safety)
  const uniqueCompletions = [...new Set(currentCompletions)];

  return {
    ...habit,
    completions: uniqueCompletions
  };
}