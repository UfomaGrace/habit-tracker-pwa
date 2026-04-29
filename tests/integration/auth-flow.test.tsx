import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from '@/app/login/page';
import SignupPage from '@/app/signup/page';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe('auth flow', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('submits the signup form and creates a session', async () => {
    render(<SignupPage />);
    screen.debug();
    fireEvent.change(screen.getByTestId('auth-signup-email'), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByTestId('auth-signup-password'), {
      target: { value: 'password123' },
    });

    fireEvent.click(screen.getByTestId('auth-signup-submit'));

    await waitFor(() => {
      expect(localStorage.getItem('habit-tracker-session')).not.toBeNull();
    });
  });

  it('shows an error for duplicate signup email', async () => {
    localStorage.setItem('habit-tracker-users', JSON.stringify([{
      id: '1', email: 'test@example.com', password: 'password123', createdAt: new Date().toISOString()
    }]));

    render(<SignupPage />);

    fireEvent.change(screen.getByTestId('auth-signup-email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByTestId('auth-signup-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-signup-submit'));

    await waitFor(() => {
      expect(screen.getByText(/User already exists/i)).toBeInTheDocument();
    });
  });

  it('submits the login form and stores the active session', async () => {
    localStorage.setItem('habit-tracker-users', JSON.stringify([{
      id: '1', email: 'test@example.com', password: 'password123', createdAt: new Date().toISOString()
    }]));

    render(<LoginPage />);

    fireEvent.change(screen.getByTestId('auth-login-email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByTestId('auth-login-password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('auth-login-submit'));

    await waitFor(() => {
      expect(localStorage.getItem('habit-tracker-session')).not.toBeNull();
    });
  });

  it('shows an error for invalid login credentials', async () => {
    render(<LoginPage />);

    fireEvent.change(screen.getByTestId('auth-login-email'), { target: { value: 'wrong@example.com' } });
    fireEvent.change(screen.getByTestId('auth-login-password'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByTestId('auth-login-submit'));

    await waitFor(() => {
      expect(screen.getByText(/Invalid email or password/i)).toBeInTheDocument();
    });
  });
});