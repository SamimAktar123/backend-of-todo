const express = require('express');
const app = express();
require("dotenv").config()
const Authrouter = require("./routs/auth");
const adminRoute = require('./routs/admin')
const connectdb = require("./utils/db")
var cookieParser = require('cookie-parser')
app.use(express.json())
app.use(cookieParser())

const port = process.env.PORT
connectdb();
app.use("/user", Authrouter)
app.use('/admin', adminRoute)
app.listen(port, () => {
    console.log("server is listinig")
})