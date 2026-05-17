const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 720,
    retries: { runMode: 2, openMode: 0 },  // reintenta en CI, no en local
    defaultCommandTimeout: 10000,
    chromeWebSecurity: false,
    env: {
      validEmail: 'johndoe@test.com',
      validPassword: 'Test@1234',
    },
  },
  component: {
    specPattern: 'cypress/component/**/*.cy.js',
    supportFile: 'cypress/support/component.js',
  },
  setupNodeEvents(on, config) {
    on('before:browser:launch', (browser = {}, launchOptions) => {
      if (browser.family === 'chromium') {
        launchOptions.args.push('--disble-blink-features=AutomationControlled)')
        launchOptions.args.push('--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36')
      }
      return launchOptions
    })
  }
})