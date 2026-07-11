import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

// Test runner config. `tsconfigPaths` teaches Vitest the `@/*` alias from
// tsconfig.json so tests import app code the same way the app does.
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: "node",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    // Security tests are the whole suite for now; keep them isolated so a
    // live-DB test can't leak env/state into a mocked unit test.
    include: ["tests/**/*.test.ts"],
    testTimeout: 15_000,
  },
});
