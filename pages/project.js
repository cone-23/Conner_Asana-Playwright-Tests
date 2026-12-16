const { expect } = require('@playwright/test');

// Navigate to the requested project
async function navigateToProject(page, projectName) {

    const projectButton = page.getByRole('button', {
        name: new RegExp(`^${projectName}`)
    });

    await projectButton.click();

}

// Verify task, column, and tags
async function verifyTask(page, testCase) {

    // Locate the requested column
    const column = page.locator('div.flex.flex-col.w-80').filter({
        has: page.getByRole('heading', {
            name: new RegExp(`^${testCase.column} \\(\\d+\\)$`)
        })
    });

    // Verify the column exists
    await expect(column).toHaveCount(1);

    // Locate the task heading inside the correct column
    const taskHeading = column.getByRole('heading', {
        name: testCase.task,
        exact: true
    });

    // Verify the task is in the expected column
    await expect(taskHeading).toBeVisible();

    // Locate the individual task card
    const taskCard = taskHeading.locator('xpath=..');

    // Verify every expected tag is present
    for (const tag of testCase.tags) {

        await expect(
            taskCard.getByText(tag, { exact: true })
        ).toBeVisible();

    }

}

module.exports = {
    navigateToProject,
    verifyTask
};