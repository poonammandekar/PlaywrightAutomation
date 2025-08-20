// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  /* Run tests in files in parallel */
  //each step timeout
  timeout:30*1000,
  //each step timeout
  expect:{
    timeout:5000
  },

  reporter:'html',
  use:  {
    browserName: 'chromium',
    headless:false,
    screenshot:'on',
    trace:'retain-on-failure' //on,off
  }
});

module.exports= config;

