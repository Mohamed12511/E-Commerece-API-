
const Review=require('../models/review');
const Product=require('../models/product');
const {StatusCodes}=require('http-status-codes');
const customError=require('../errors/index');
const {checkPermissions}=require('../utils/index');

const createReview=async(req,res)=>{
const isProductExist=await Product.findOne({_id:req.body.product});
if(!isProductExist)throw new customError.BadRequestError("Please Provide the Product");
const AlreadySumbitted=await Review.findOne({user:req.user.userId,product:req.body.product});
if(AlreadySumbitted)
    throw new customError.BadRequestError("You alread submitted a review for this product");
req.body.user=req.user.userId;
const review=await Review.create(req.body);
res.status(StatusCodes.CREATED).json({review});
};


const getReview=async(req,res)=>{
const {id}=req.params;
const review=await Review.findOne({_id:id})
.populate('product','name')
.populate('user','name');
if(!review) throw new customError.NotFoundError(`Review with id ${id} not found`);
res.status(StatusCodes.OK).json({review});
}

const getReviews=async(req,res)=>{
const reviews=await Review.find({})
.populate('product','name')
.populate('user','name');
res.status(StatusCodes.OK).json({reviews,count:reviews.length});
}

const updateReview=async(req,res)=>{
const {id}=req.params;
const {rating, title, comment}=req.body;
if(!rating||!title||!comment)throw new customError.BadRequestError("Please Provde rating & title & comment");
const review=await Review.findOne({_id:id});
if(!review) throw new customError.NotFoundError(`Review with id ${id} not found`);
checkPermissions(req.user,review.user);
review.title=title;
review.rating=rating;
review.comment=comment;
await review.save({validateBeforeSave:true});
res.status(StatusCodes.OK).json({review});
}

const deleteReview=async(req,res)=>{
const {id}=req.params;
const review=await Review.findOne({_id:id});
if(!review)throw new customError.NotFoundError(`Review with id ${id} not Found`);
checkPermissions(req.user,review.user);
await review.remove();
res.status(StatusCodes.OK).send("Successfully Deleted");
}

const getSingleProdcutReviews=async(req,res)=>{
    const{id:productId}=req.params;
    const reviews=await Review.find({product:productId});
    res.status(StatusCodes.OK).json({reviews,count:reviews.length});
}

module.exports={getReview,getReviews,updateReview,deleteReview,createReview,getSingleProdcutReviews};