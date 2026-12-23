const { userModel, todoModel } = require("../models/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require("dotenv").config()

const register = async (req, res) => {
    try {
        const { username, password, email } = req.body;
        // console.log(typeof password)

        const existUser = await userModel.findOne({ email });

        if (existUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists, please login"
            });
        }
        const hashpassword = await bcrypt.hash(password, 6)
        const user = await userModel.create({
            username,
            email,
            password: hashpassword
        });

        return res.status(201).json({
            success: true,
            message: "User registration successful",
            user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Step 1: Find user
        const user = await userModel.findOne({ email });

        // Step 2: Check user exists
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Account not found. Please register first"
            });
        }

        // Step 3: Compare password
        const isvalidpassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!isvalidpassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        // Step 4: Generate JWT token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SCREATE,
            { expiresIn: "1d" }
        );

        // Step 5: Store token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 86400000
        });

        // Step 6: Send response
        return res.status(200).json({
            success: true,
            message: "User login successfully",
            token
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const addtask = async (req, res) => {
    const title = req.body.title
    const userId = req.userId
    await todoModel.create({
        userId,
        title
    })
    res.status(200).json({
        success: true,
        message: "task add sucessfull"
    })
}

const todos = async (req, res) => {
    const userId = req.userId

    const todo = await todoModel.find({ userId });


    if (!todos) {
        res.status(400).json({
            success: false,
            message: "yours todos are empty"
        })
    }
    const titles = todo.map((item) => {
        return item.title;
    });

    return res.status(200).json({
        success: true,
        titles: titles
    });

}

const updatetodo = async (req, res) => {
    try {
        const userId = req.userId;
        const todoId = req.params.id;

        const updateTitle = req.body.title;

        console.log("New title:", updateTitle);

        if (!updateTitle) {
            return res.status(400).json({
                success: false,
                message: "Title is required"
            });
        }

        const updatedTodo = await todoModel.findOneAndUpdate(
            {
                _id: todoId,
                userId: userId
            },
            {
                $set: {
                    title: updateTitle
                }
            }
        );



        if (!updatedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Update successful",

        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const deleteTodo = async (req, res) => {
    try {
        const userId = req.userId;
        const todoId = req.params.id;


        const deletetodo = await todoModel.findOneAndDelete({
            _id: todoId,
            userId: userId
        });



        if (!deletetodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { register, login, addtask, todos, deleteTodo, updatetodo };