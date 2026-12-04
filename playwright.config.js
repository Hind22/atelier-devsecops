const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './e2e',
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3000',
    browserName: 'chromium'
  },
  webServer: {
    command: 'npm start',
    url: 'http://localhost:3000/login.html',
    reuseExistingServer: !process.env.CI
  }
});
