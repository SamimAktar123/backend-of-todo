const jwt = require('jsonwebtoken')
require('dotenv').config()
const isUserverify = async (req, res, next) => {
    const token = req.cookies.token;
    const userverifiedToken = jwt.verify(token, process.env.JWT_SCREATE);
    if (!userverifiedToken) {
        return res.status(400).json({
            success: false,
            message: "please login first"
        })
    }

    req.userId = userverifiedToken.id
    next()

}

module.exports = isUserverify