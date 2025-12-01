
const express=require('express');
const route=express.Router();
const {authenticateUser,authorizePermissions}=require('../../middleware/authentication');
const {
    getProduct,
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    uploadImage}=require('../../controllers/product_controller');
    
const {getSingleProdcutReviews}=require('../../controllers/review_controller');
route.get('/',getProducts)
route.post('/',authenticateUser,authorizePermissions('admin'),createProduct);
route.patch('/:id',authenticateUser,authorizePermissions('admin'),updateProduct);
route.delete('/:id',authenticateUser,authorizePermissions('admin'),deleteProduct);
route.post('/uploadImage',authenticateUser,authorizePermissions('admin'),uploadImage);
route.get('/:id',getProduct);
route.get('/:id/reviews',getSingleProdcutReviews);

module.exports=route;