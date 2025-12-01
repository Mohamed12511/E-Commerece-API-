
const express=require('express');
const route=express.Router();
const {getOrder,getOrders,updateOrder,createOrder,getCurrentUserOrders}
=require('../../controllers/order_controller');

const {authenticateUser,authorizePermissions}=require('../../middleware/authentication');

route.post('/',authenticateUser,createOrder);
route.get('/',authenticateUser,authorizePermissions('admin'),getOrders);
route.get('/showAllMyOrders',authenticateUser,getCurrentUserOrders);
route.patch('/:id',authenticateUser,updateOrder);
route.get('/:id',authenticateUser,getOrder);

module.exports=route;