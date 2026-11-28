const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataForOrder: {
            username: "test123@automation.com",
            password: "!Password1",
            productName: "ZARA COAT 3"
        }
    }
)
