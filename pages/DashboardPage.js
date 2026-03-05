class DashboardPage{

constructor(page){
this.page = page
}

async verifyDashboard(){

await this.page.waitForSelector('h6:has-text("Dashboard")')

}

async goToPIM(){

await this.page.click('span:has-text("PIM")')

}

async logout(){

await this.page.click('.oxd-userdropdown-tab')

await this.page.click('a:has-text("Logout")')

}

}

module.exports = {DashboardPage}