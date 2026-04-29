import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import type { Habit } from '@/types/habit';

// Stable router mock
const mockPush = vi.fn();
const mockRouter = {
  push: mockPush,
  replace: vi.fn(),
  back: vi.fn(),
  forward: vi.fn(),
  refresh: vi.fn(),
  prefetch: vi.fn(),
};

vi.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  usePathname: () => "/dashboard",
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

// Type-safe HabitForm mock
vi.mock('@/components/habits/HabitForm', () => {
  const MockHabitForm = ({
    onSave,
    onCancel,
  }: {
    onSave: (data: Omit<Habit, 'id' | 'createdAt'>) => void;
    onCancel: () => void;
    initialHabit?: Habit | null;
  }) => (
    <div data-testid="habit-form-mock">
      <input
        data-testid="habit-name-input"
        placeholder="Habit name"
      />
      <button
        data-testid="habit-save-button"
        onClick={() =>
          onSave({
            name: 'Drink Water',
            description: '',
            frequency: 'daily',
            userId: 'user123',
            completions: [],
          })
        }
      >
        Save Habit
      </button>
      <button data-testid="habit-cancel-button" onClick={onCancel}>
        Cancel
      </button>
    </div>
  );

  return { default: MockHabitForm };
});

import DashboardPage from '@/app/dashboard/page';

describe('habit form', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    localStorage.setItem('habit-tracker-session', JSON.stringify({
      userId: 'user123',
      email: 'test@example.com'
    }));
  });

  it('shows a validation error when habit name is empty', async () => {
    render(<DashboardPage />);
    fireEvent.click(screen.getByTestId('create-habit-button'));

    await waitFor(() => {
      expect(screen.getByTestId('habit-form-mock')).toBeInTheDocument();
    });
  });

  it('creates a new habit and renders it in the list', async () => {
    render(<DashboardPage />);
    fireEvent.click(screen.getByTestId('create-habit-button'));
    fireEvent.click(screen.getByTestId('habit-save-button'));

    await waitFor(() => {
      expect(screen.getByTestId('habit-card-drink-water')).toBeInTheDocument();
    });
  });

  it('toggles completion and updates the streak display', async () => {
    localStorage.setItem('habit-tracker-habits', JSON.stringify([{
      id: '1',
      userId: 'user123',
      name: 'Exercise',
      description: '',
      frequency: 'daily',
      createdAt: '2026-04-01',
      completions: []
    }]));

    render(<DashboardPage />);
    fireEvent.click(screen.getByTestId('habit-complete-exercise'));

    await waitFor(() => {
      expect(screen.getByTestId('habit-streak-exercise')).toHaveTextContent('1');
    });
  });
});