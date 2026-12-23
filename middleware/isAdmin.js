const jwt = require('jsonwebtoken');
const { adminModel } = require('../models/user');

require('dotenv').config();

const isAdmincheaked = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            });
        }

        const decodedToken = jwt.verify(
            token,
            process.env.ADMIN_JWT_SCREATE
        );


        const admin = await adminModel.findById(decodedToken.id);

        if (!admin) {
            return res.status(403).json({
                success: false,
                message: "Admin not found"
            });
        }

        if (admin.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Only admin can access"
            });
        }

        req.admin = admin;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = isAdmincheaked;