import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // The Playwright tests in e2e/ are not Vitest's to run.
    include: ['test/**/*.test.ts'],
    // A test that fails is tried twice more. A pass on a retry is how a flaky test shows itself within one run.
    retry: 2,
    // flaky-quarantine's reporter keeps "passed on a retry" in its report; Vitest's own JUnit report drops it.
    reporters: ['default', ['flaky-quarantine/vitest', { outputFile: 'reports/flaky-quarantine.json' }]],
  },
});
