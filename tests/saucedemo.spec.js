const {test, expect} = require ('@playwright/test')
const LoginPage = require('../pages/loginpage')
const productpage = require('../pages/productpage')
const creds = require('../utils/credentials')
const data = require('../utils/testdata')
const checkoutpage = require('../pages/checkoutpage')
const finalpage = require('../pages/finalpage')

test('login sauce demo', async({page})=>{
    const login = new LoginPage(page)
    const product = new productpage(page)
    const checkout = new checkoutpage(page)
    const final = new finalpage(page)
    await login.goto()
    await login.login(creds.username, creds.password)
    await expect(page).toHaveURL(/inventory/)


    await product.addtocart()
    await product.gotocart()

    await expect(page).toHaveURL(/cart/)

    await checkout.checkout()
    await expect(page).toHaveURL(/checkout-step-one/);
    await checkout.details(
        data.firstname,
        data.lastname,
        data.zipcode
    )

    await final.final()
    await page.pause()
})