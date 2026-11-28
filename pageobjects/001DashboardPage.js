class DashboardPage {
    
    constructor(page) {
        this.products = page.locator(".card-body")
        this.productsText = page.locator(".card-body")
        this.cart = page.locator('[routerlink="/dashboard/cart"]');
        this.titles = page.locator('div.col-lg-4 b')
    }

    async searchProductAddCart(productName)
    {
           
            await this.titles.first().waitFor();
        
            // console.log(await cardTitles.first().textContent())
            const allTitles = await this.productsText.allTextContents()
            console.log(allTitles)
        
            // Add to cart
            const count = await this.products.count();
            for (let i = 0; i < count; ++i) {
                if (await this.products.nth(i).locator("b").textContent() === productName) {
                    await this.page.pause();
                    await this.products.nth(i).locator("text= Add To Cart").click();
                    await this.page.pause();
                    break;
                }
            }
    }

    async navigateToCart()
    {
        await  this.cart.click();
    }

}

module.exports = { DashboardPage };