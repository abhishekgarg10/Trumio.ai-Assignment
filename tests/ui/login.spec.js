const { test, expect } = require('@playwright/test')

const { LoginPage } = require('../../pages/LoginPage')
const { DashboardPage } = require('../../pages/DashboardPage')

const data = require('../../utils/testData')

test('Validate login and logout workflow', async ({ page }) => {

const login = new LoginPage(page)
const dashboard = new DashboardPage(page)

await login.navigate()

await login.login(data.login.username, data.login.password)

await page.waitForSelector('h6:has-text("Dashboard")')

await expect(page.locator('h6:has-text("Dashboard")')).toBeVisible()

await dashboard.logout()

await expect(page).toHaveURL(/login/)

})

test('Invalid login validation', async ({ page }) => {

const login = new LoginPage(page)

await login.navigate()

await login.login("wrong", "wrong")

await expect(page.getByText('Invalid credentials')).toBeVisible()

})
