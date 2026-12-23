const express = require("express");
const Authrouter = express.Router();
const { register, login, addtask, todos, deleteTodo, updatetodo } = require("../contoler/registration");
const isUserverify = require('../middleware/isUserverify')

Authrouter.post("/register", register);
Authrouter.post('/login', login);
Authrouter.post('/addtask', isUserverify, addtask)
Authrouter.get('/todo', isUserverify, todos)
Authrouter.patch('/update-todo/:id', isUserverify, updatetodo)
Authrouter.delete('/delete-todo/:id', isUserverify, deleteTodo)

module.exports = Authrouter;