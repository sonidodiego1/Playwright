const { LoginPage } = require("./LoginPage");
const { DashboardPage } = require('./DashboardPage')
class POManager {

    constructor(page) {
        this.page = page;
        this.logginPage = new LoginPage(this.page)
        this.dashboardPage = new DashboardPage(this.page)
    }

    getLoginPage() {
        return this.logginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }
}

module.exports = { POManager }