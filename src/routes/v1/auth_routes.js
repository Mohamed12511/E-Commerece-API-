const express=require('express');
const route=express.Router();
const {login,logout,register}=require('../../controllers/auth_controller');

route.post('/login',login);
route.post('/register',register);
route.get('/logout',logout);

module.exports=route;