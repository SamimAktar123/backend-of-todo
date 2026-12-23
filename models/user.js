const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    role: {
        type: String,
        enum: ['admin', "user"],
        default: "user"
    }

})

const adminSchema = new mongoose.Schema({
    username: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    role: {
        type: String,

        default: "admin"
    },
    isverify: {
        type: Boolean,
        default: false
    }

})

const todoSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    title: {
        type: String,
        required: true
    }
});
const userModel = mongoose.model('user', userSchema)
const adminModel = mongoose.model('admin', adminSchema)
const todoModel = mongoose.model('usertodo', todoSchema)
module.exports = { userModel, adminModel, todoModel };