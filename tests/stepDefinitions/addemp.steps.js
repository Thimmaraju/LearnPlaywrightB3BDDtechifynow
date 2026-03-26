
import { expect } from '@playwright/test';
import { Given, When, Then } from '@cucumber/cucumber'

When('User clicks on PIM menu', async function () {

    await page.locator('//a[@href="/web/index.php/pim/viewPimModule"]').click()

});

When('User clicks on add employee submenu', async function () {

    await page.locator("//a[text()='Add Employee']").click()
});

When('User enter firstname as {string} and lastname as {string}', async function (firstname, lastname) {

    await page.locator('input[name="firstName"]').fill(firstname)

    await page.locator('input[name="lastName"]').fill(lastname)

});

When('User clicks on save button', async function () {

    await page.locator('//button[@type="submit"]').click()

});

Then('Employee should be created successfully', async function () {

    await expect(page.locator("//h6[text()='Personal Details']")).toBeVisible()
});


Then('User should see validation messages for Mandatory fields', async function () {

    await expect(page.locator('//span[@class="oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message"]').first()).toHaveText("Required")

    await expect(page.locator('//span[@class="oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message"]').last()).toHaveText("Required")
});