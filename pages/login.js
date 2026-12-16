const { expect } = require('@playwright/test');

async function login(page) {

    // Navigate to the Asana demo application
    await page.goto('https://create-asana-like-pr-39y5.bolt.host/');

    // Enter username
    await page.getByRole('textbox', { name: 'Username' }).fill('admin');

    // Enter password
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');

    // Submit login form
    await page.getByRole('button', { name: 'Sign in' }).click();

    // Verify successful login
    await expect(
        page.getByRole('button', { name: 'Sign in' })
    ).toBeHidden();

}

module.exports = { login };