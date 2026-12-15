import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  // A test that fails is tried twice more. A pass on a retry is how a flaky test shows itself within one run.
  retries: 2,
  // includeRetries: without it, the JUnit report does not show that a test failed before it passed on a retry.
  // includeProjectInTestName: with more than one project, the same test in two browsers would share an id.
  reporter: [
    ['list'],
    ['junit', { outputFile: 'reports/junit.xml', includeRetries: true, includeProjectInTestName: true }],
  ],
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
