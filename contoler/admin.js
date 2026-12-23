const { userModel, adminModel, todoModel } = require('../models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require("dotenv").config()


const getalluser = async (req, res) => {
    const users = await userModel.find();
    if (!users) {
        return res.status(404).json({
            success: false,
            message: "no user found"
        })

    }
    return res.status(200).json({
        success: true,
        users
    })

}


const registeradmin = async (req, res) => {
    const { username, email, password } = req.body;
    const existsAdmin = await adminModel.findOne({ email });
    if (existsAdmin) {
        res.status(400).json({
            success: false,
            message: "admin alredy exist,please login "
        })
    }
    const hashpassword = await bcrypt.hash(password, 7)
    const admin = await adminModel.create({
        username, email, password: hashpassword
    })
    res.status(200).json({
        success: true,
        message: "admin registration successfull"
    })



}

const loginadmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const isvalidemail = await adminModel.findOne({ email });

        if (!isvalidemail) {
            return res.status(400).json({
                success: false,
                message: "Please register first"
            });
        }

        if (!isvalidemail.isverify) {
            return res.status(403).json({
                success: false,
                message: "You are not verified yet"
            });
        }

        const isverifypassword = await bcrypt.compare(
            password,
            isvalidemail.password
        );

        if (!isverifypassword) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            });
        }

        console.log("Admin ID before JWT:", isvalidemail._id);

        const token = jwt.sign(
            {
                id: isvalidemail._id.toString(),
                role: isvalidemail.role
            },
            process.env.ADMIN_JWT_SCREATE,
            { expiresIn: "1d" }
        );

        console.log(token);

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            maxAge: 86400000
        });

        return res.status(200).json({
            success: true,
            message: "Admin login successful"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const adminverification = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const existingAdmin = await adminModel.findOne({ email });

        if (!existingAdmin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        if (existingAdmin.isverify === true) {
            return res.status(400).json({
                success: false,
                message: "Admin already verified"
            });
        }

        const updatedAdmin = await adminModel.findOneAndUpdate(
            { email },
            { $set: { isverify: true } },
            { new: true }
        );

        return res.status(200).json({
            success: true,
            message: "Admin verification successful"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
const giveusertask = async (req, res) => {

    try {
        const userid = req.params.id;
        const task = req.body.title

        const finduser = await userModel.findById(userid);

        if (!finduser) {
            return res.status(400).json({
                success: false,
                message: "User not found",

            });
        }

        const newtask = await todoModel.create({
            userId: userid,
            title: task
        })
        res.status(200).json({
            success: true,
            message: "task given",
            newtask
        })



    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteuserTask = async (req, res) => {
    try {
        const userid = req.params.id;

        const findtask = await todoModel.findOneAndDelete({

            userId: userid
        })

        res.status(200).json({
            success: true,
            message: "user task delete sucessfully"
        })


    } catch (error) {
        console.log(error)
    }
}

const updateuserTask = async (req, res) => {
    try {
        const userId = req.params.id;
        const newtask = req.body.title;
        const updatetask = await todoModel.findOneAndUpdate({
            userId: userId
        }, {
            $set: { title: newtask }
        })
        res.status(200).json({
            success: true,
            message: "updatesucessfull"
        })
    } catch (error) {
        console.log(error)
    }
}

const deleteUser = async (req, res) => {
    try {
        const userid = req.params.id;
        const deleteuser = await userModel.findByIdAndDelete(userid)
        res.status(200).json({
            success: true,
            message: "user delete sucessfull"
        })

    } catch (error) {
        console.log(error)
    }

}


module.exports = { getalluser, registeradmin, loginadmin, adminverification, giveusertask, deleteuserTask, updateuserTask, deleteUser }