class productpage{
    constructor(page){
        this.page = page
        this.addtocartbtn = '[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]'
        this.gotocartbtn = '.shopping_cart_link'
    }

    async addtocart(){
        await this.page.click(this.addtocartbtn)
    }

    async gotocart(){
        await  this.page.click(this.gotocartbtn)
    
    }
}
module.exports= productpage