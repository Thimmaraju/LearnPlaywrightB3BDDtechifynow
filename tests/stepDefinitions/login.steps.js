
import { expect } from '@playwright/test';
import { Given, When, Then } from '@cucumber/cucumber'

Given('User Launch the Application', async function () {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

});


When('user enter username and password', async function () {

    await page.locator('//input[@name="username"]').fill("Admin")
    await page.locator('//input[@name="password"]').fill("admin123")

});

When('User enter username {string} and enter Password {string}', async function (username, password) {


    await page.locator('//input[@name="username"]').fill(username)
    await page.locator('//input[@name="password"]').fill(password)
});

When('User clicks on login button', async function () {

    await page.locator('//button[@type="submit"]').click()
});

Then('User should be navigated to dashboard page', async function () {
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
});


 Then('User should get login error Message', async function () {
        await expect(page.locator("//p[text()='Invalid credentials']")).toBeVisible()
         });