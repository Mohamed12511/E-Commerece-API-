

const express=require('express');
const route=express.Router();
const {getUser,getUsers,updateUser,updateUserPassword,showCurrentUser}
=require('../../controllers/user_controllers');

const {authenticateUser,authorizePermissions}=require('../../middleware/authentication');

route.get('/',authenticateUser,authorizePermissions('admin','owner'),getUsers);
route.get('/showMe',authenticateUser,showCurrentUser);
route.patch('/updateUser',authenticateUser,updateUser);
route.patch('/updateUserPassword',authenticateUser,updateUserPassword);
route.get('/:id',authenticateUser,getUser);

module.exports=route;