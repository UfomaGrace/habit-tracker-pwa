/* MENTOR_TRACE_STAGE3_HABIT_A91 */

import { describe, it, expect } from 'vitest';
import calculateCurrentStreak  from '../../src/lib/streaks';

describe('calculateCurrentStreak', () => {
  const today = '2026-04-27';

  it('returns 0 when completions is empty', () => {
    expect(calculateCurrentStreak([])).toBe(0);
  });

  it('returns 0 when today is not completed', () => {
    expect(calculateCurrentStreak(['2026-04-25'], today)).toBe(0);
  });

  it('returns the correct streak for consecutive completed days', () => {
    expect(calculateCurrentStreak([today, '2026-04-26', '2026-04-25'], today)).toBe(3);
  });

  it('ignores duplicate completion dates', () => {
    expect(calculateCurrentStreak([today, today, '2026-04-26'], today)).toBe(2);
  });

  it('breaks the streak when a calendar day is missing', () => {
    expect(calculateCurrentStreak([today, '2026-04-25', '2026-04-23'], today)).toBe(1);
  });
});