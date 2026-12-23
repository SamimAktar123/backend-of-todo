const express = require('express');
const adminRoute = express.Router();
const { getalluser, registeradmin, loginadmin, adminverification, giveusertask, deleteuserTask, updateuserTask, deleteUser } = require('../contoler/admin')
const isAdmincheaked = require('../middleware/isAdmin')
adminRoute.post('/adminRegister', registeradmin)
adminRoute.get('/loginadmin', loginadmin)
adminRoute.patch('/verification', adminverification)
adminRoute.get('/getalluser', isAdmincheaked, getalluser)
adminRoute.post('/giveusertask/:id', isAdmincheaked, giveusertask);
adminRoute.post('/delete-task/:id', isAdmincheaked, deleteuserTask);
adminRoute.patch('/update-task/:id', isAdmincheaked, updateuserTask);
adminRoute.delete('/delete-user/:id', isAdmincheaked, deleteUser)


module.exports = adminRoute