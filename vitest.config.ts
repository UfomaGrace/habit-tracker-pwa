import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  resolve: {
    tsconfigPaths: true,
  },

  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}'],
    exclude: ['**/node_modules/**', '.next/**', '**/dist/**'],
    setupFiles: ['./tests/setup.ts'],   // ← this line is the key fix
    pool: 'forks',
    maxWorkers: 1,
  },
});