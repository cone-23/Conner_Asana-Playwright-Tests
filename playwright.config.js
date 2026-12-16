const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

    // Directory containing automated tests
    testDir: './tests',

    // Run tests sequentially
    workers: 1,

    // Configure test reporting
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // Browser and test settings
    use: {
        baseURL: 'https://create-asana-like-pr-39y5.bolt.host/',

        // Run tests without displaying the browser by default
        headless: true,

        // Capture screenshots when tests fail
        screenshot: 'only-on-failure',

        // Retain execution traces when tests fail
        trace: 'retain-on-failure'
    },

    // Browser configuration
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        }
    ]

});