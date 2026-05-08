class finalpage{
    constructor(page){
        this.page = page
        this.finishbtn = '#finish'
        this.backhomebtn ='#back-to-products'
        this.optionbtn = '#react-burger-menu-btn'
        this.logoutbtn = '#logout_sidebar_link'
    }

    async final(){
        await this.page.click(this.finishbtn)
        await this.page.click(this.optionbtn)
        await this.page.click(this.logoutbtn)
    }

}
module.exports = finalpage