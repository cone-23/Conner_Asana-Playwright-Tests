const { test } = require('@playwright/test');

const { login } = require('../pages/login');

const {
    navigateToProject,
    verifyTask
} = require('../pages/project');

const testData = require('../data/testData.json');

// Execute each test scenario from the JSON file
for (const testCase of testData.testCases) {

    test(`Test Case ${testCase.id}: ${testCase.task}`, async ({ page }) => {

        // Step 1: Log into the application
        await login(page);

        // Step 2: Navigate to the appropriate project
        await navigateToProject(page, testCase.project);

        // Step 3: Verify the task, column, and tags
        await verifyTask(page, testCase);

    });

}