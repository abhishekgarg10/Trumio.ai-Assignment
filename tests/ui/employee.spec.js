const {test,expect} = require('@playwright/test')

const {LoginPage} = require('../../pages/LoginPage')
const {DashboardPage} = require('../../pages/DashboardPage')
const {PIMPage} = require('../../pages/PIMPage')
test.setTimeout(60000)

const data = require('../../utils/testData')

test('Employee CRUD workflow', async ({page}) => {

const login = new LoginPage(page)

const dashboard = new DashboardPage(page)

const pim = new PIMPage(page)

await login.navigate()

await login.login(data.login.username,data.login.password)

await dashboard.goToPIM()

await pim.addEmployee(
data.employee.firstName,
data.employee.lastName,
data.employee.employeeId
)

await expect(page.locator('text=Successfully Saved')).toBeVisible()

await dashboard.goToPIM()

await page.getByRole('link', { name: 'Employee List' }).click()

await expect(page.locator('input[placeholder="Type for hints..."]').first()).toBeVisible()



await pim.searchEmployee(data.employee.firstName)

await expect(page.locator('.oxd-table-body'))
.toContainText(data.employee.firstName)

await page.click("//button[normalize-space()='Search']");

await page.waitForTimeout(2000) 

//edit

await pim.editEmployee()

await expect(page.locator('text=Successfully Updated')).toBeVisible()

//delete


await page.getByRole('link', { name: 'Employee List' }).click()
await expect(page.locator('input[placeholder="Type for hints..."]').first()).toBeVisible()



await pim.searchEmployee(data.employee.firstName)

await expect(page.locator('.oxd-table-body'))
.toContainText(data.employee.firstName)

await page.click("//button[normalize-space()='Search']");

await page.waitForTimeout(2000) 

await pim.deleteEmployee()

await expect(page.locator('text=Successfully Deleted')).toBeVisible()
})