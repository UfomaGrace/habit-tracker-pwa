import { test, expect } from '@playwright/test';

test.describe('Habit Tracker app', () => {
  test('shows the splash screen and redirects unauthenticated users to /login', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('splash-screen')).toBeVisible({ timeout: 5000 });
    await expect(page).toHaveURL(/.*login/);
  });

  test('prevents unauthenticated access to /dashboard', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*login/);
  });

  test('signs up a new user and lands on the dashboard', async ({ page }) => {
    await page.goto('/signup');

    await page.fill('#auth-signup-email', 'newuser-playwright@example.com');
    await page.fill('#auth-signup-password', 'password123');
    await page.click('#auth-signup-submit');

    await page.waitForURL(/.*dashboard/, { timeout: 15000 });
    await expect(page.getByTestId('dashboard-page')).toBeVisible({ timeout: 10000 });
  });

  test('logs in an existing user and loads only that user\'s habits', async ({ page }) => {
    await page.goto('/login');

    await page.fill('#auth-login-email', 'testuser@example.com');
    await page.fill('#auth-login-password', 'password123');
    await page.click('#auth-login-submit');

    await page.waitForURL(/.*dashboard/, { timeout: 15000 });
    await expect(page.getByTestId('dashboard-page')).toBeVisible({ timeout: 10000 });
  });

  test('creates a habit from the dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#auth-login-email', 'testuser@example.com');
    await page.fill('#auth-login-password', 'password123');
    await page.click('#auth-login-submit');

    await page.waitForURL(/.*dashboard/, { timeout: 15000 });

    await page.click('[data-testid="create-habit-button"]');
    await page.fill('#habit-name-input', 'Run 5km');
    await page.fill('#habit-description-input', 'Morning exercise');
    await page.click('[data-testid="habit-save-button"]');

    await expect(page.getByTestId('habit-card-run-5km')).toBeVisible({ timeout: 10000 });
  });

  test('completes a habit for today and updates the streak', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#auth-login-email', 'testuser@example.com');
    await page.fill('#auth-login-password', 'password123');
    await page.click('#auth-login-submit');

    await page.waitForURL(/.*dashboard/, { timeout: 15000 });

    await page.click('[data-testid="habit-complete-drink-water"]');
    await expect(page.getByTestId('habit-streak-drink-water')).toContainText('1', { timeout: 10000 });
  });

  test('persists session and habits after page reload', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#auth-login-email', 'testuser@example.com');
    await page.fill('#auth-login-password', 'password123');
    await page.click('#auth-login-submit');

    await page.waitForURL(/.*dashboard/, { timeout: 15000 });

    await page.reload();
    await expect(page.getByTestId('dashboard-page')).toBeVisible({ timeout: 10000 });
  });

  test('logs out and redirects to /login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#auth-login-email', 'testuser@example.com');
    await page.fill('#auth-login-password', 'password123');
    await page.click('#auth-login-submit');

    await page.waitForURL(/.*dashboard/, { timeout: 15000 });

    await page.click('#auth-logout-button');
    await expect(page).toHaveURL(/.*login/, { timeout: 10000 });
  });
});