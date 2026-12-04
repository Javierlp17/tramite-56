import { defineConfig } from '@playwright/test';

export default defineConfig({
testDir: './tests',
timeout: 120_000,
expect: {
timeout: 10_000,
},
reporter: [['html', { open: 'always' }]],
use: {
browserName: 'chromium',
channel: 'chrome',
headless: false,
actionTimeout: 30_000,
navigationTimeout: 60_000,
screenshot: 'only-on-failure',
video: 'retain-on-failure',
trace: 'on-first-retry',
},
});
