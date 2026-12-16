const { test } = require('@playwright/test');
const { login } = require('../pages/login');

test('Successfully log into Asana demo application', async ({ page }) => {

    await login(page);

});