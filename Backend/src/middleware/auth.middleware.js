const jwt = require('jsonwebtoken');
const blackListTokenModel = require('../models/blacklist.model');

async function authMiddlewareUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Token not found"
        })
    }
    const blackListToken = await blackListTokenModel.findOne({ token });

    if (blackListToken) {
        return res.status(401).json({
            message: "Token is invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded, '------------------ authmiddleware decoded token');
        req.user = decoded;
        next();
    }
    catch (err) {
        return res.status(401).json({
            message: "Invalid token, please login to access this resource"
        })
    }

}

module.exports = {authMiddlewareUser};