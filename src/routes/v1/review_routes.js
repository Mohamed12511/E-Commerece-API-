
const express=require('express');
const route=express.Router();
const {authenticateUser}=require('../../middleware/authentication');
const {
    getReview,
    getReviews,
    createReview,
    updateReview,
    deleteReview}=require('../../controllers/review_controller');

route.get('/',getReviews)
route.post('/',authenticateUser,createReview);
route.patch('/:id',authenticateUser,updateReview);
route.delete('/:id',authenticateUser,deleteReview);
route.get('/:id',getReview);


module.exports=route;