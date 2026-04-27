import { describe, it, expect } from 'vitest';
import { toggleHabitCompletion } from '../../src/lib/habits';
import type { Habit } from '@/types/habit';

describe('toggleHabitCompletion', () => {
  const baseHabit: Habit = {
    id: '1',
    userId: 'user1',
    name: 'Drink Water',
    description: '',
    frequency: 'daily',
    createdAt: '2026-04-01',
    completions: ['2026-04-25']
  };

  it('adds a completion date when the date is not present', () => {
    const result = toggleHabitCompletion(baseHabit, '2026-04-27');
    expect(result.completions).toContain('2026-04-27');
    expect(result.completions).toHaveLength(2);
  });

  it('removes a completion date when the date already exists', () => {
    const result = toggleHabitCompletion(baseHabit, '2026-04-25');
    expect(result.completions).not.toContain('2026-04-25');
    expect(result.completions).toHaveLength(0);
  });

  it('does not mutate the original habit object', () => {
    const result = toggleHabitCompletion(baseHabit, '2026-04-27');
    expect(result).not.toBe(baseHabit);           // different reference
    expect(baseHabit.completions).toHaveLength(1); // original unchanged
  });

  it('does not return duplicate completion dates', () => {
    const result = toggleHabitCompletion(baseHabit, '2026-04-25');
    expect(result.completions).toHaveLength(0); // no duplicates
  });
});