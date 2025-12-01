const express=require('express');
const route=express.Router();
const authRoute=require('./auth_routes');
const userRoute=require('./user_routes');
const productRoute=require('./product_routes');
const reviewRoute=require('./review_routes');
const orderRoute=require('./order_routes');
route.use('/auth',authRoute);
route.use('/users',userRoute);
route.use('/products',productRoute);
route.use('/reviews',reviewRoute);
route.use('/orders',orderRoute);


module.exports=route;