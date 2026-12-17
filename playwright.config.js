
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',

    fullyParallel: false,

    workers: 1,

    reporter: 'html',

    use: {
        browserName: 'chromium',
        headless: false,
        launchOptions: {
            slowMo: 1000
        },
        screenshot: 'only-on-failure',
        trace: 'on-first-retry'
    },

    projects: [
        {
            name: 'chromium',
            use: {
    browserName: 'chromium',
    headless: false,

    launchOptions: {
        slowMo: 1000
    },

    video: 'on',
    trace: 'on'
}
        }
    ]
});
