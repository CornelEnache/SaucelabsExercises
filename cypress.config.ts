const { defineConfig } = require('cypress');
const getCompareSnapshotsPlugin = require('cypress-image-diff-js/plugin');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    setupNodeEvents(on: any, config: any) {
      on('after:screenshot', (details: any) => {});

      on('task', {
        log(message: string) {
          return null;
        },
      });

      return getCompareSnapshotsPlugin(on, config);
    },
    env: {
      compareSnapshotsPlugin: {
        enabled: true,
        failureThreshold: 0.5,
        failureThresholdType: 'percent',
        threshold: 0.5,
        thresholdType: 'percent',
      },
    },
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports/mochawesome-report',
      overwrite: false,
      html: false,
      json: true,
      timestamp: 'mmddyyyy_HHMMss',
      reportTitle: 'Cypress Framework Test Results',
      reportPageTitle: 'SauceDemo Regression Suite',
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false,
    },

    video: true,
    videosFolder: 'cypress/reports/videos',
    screenshotsFolder: 'cypress/reports/screenshots',
    screenshot: true,
    screenshotOnRunFailure: true,
  },
});
