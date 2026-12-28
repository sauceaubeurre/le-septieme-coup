import { defineConfig } from 'vitest/config';

export default defineConfig({
  server: { port: 5173, host: '127.0.0.1' },
  build: { target: 'es2023' },
  test: { include: ['tests/unit/**/*.test.ts'] },
});
