class PIMPage{

constructor(page){
this.page = page
}

async addEmployee(first,last,id){

await this.page.getByRole('button',{name:'Add'}).click()

await this.page.getByPlaceholder('First Name').fill(first)

await this.page.getByPlaceholder('Last Name').fill(last)

await this.page.getByRole('textbox').nth(4).fill(id)

await this.page.waitForLoadState('networkidle')

await this.page.getByRole('button',{name:'Save'}).click()

}

async editEmployee(){

await this.page.click('button:has(i.bi-pencil-fill)')

await this.page.fill('input[name="middleName"]', 'Test')

await this.page.waitForTimeout(3000) // hard wait

await this.page.click('button:has-text("Save")')

}

async searchEmployee(name){

const employeeNameField = this.page.locator('input[placeholder="Type for hints..."]').nth(0)

await employeeNameField.waitFor({state:'visible'})

await employeeNameField.fill(name)

// click search
await this.page.locator('button:has-text("Search")').click()

}

async deleteEmployee(){

await this.page.click('//button[i[@class="oxd-icon bi-trash"]]')

await this.page.click('//button[text()=" Yes, Delete "]')

}

}

module.exports = {PIMPage}