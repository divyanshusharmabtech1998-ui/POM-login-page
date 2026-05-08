require ('dotenv').config()

module.exports ={
    username: process.env.SAUCE_USERNAME,
    password: process.env.SAUCE_password
}