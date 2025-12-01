const Product=require('../models/product');
const {StatusCodes}=require('http-status-codes');
const customError=require('../errors/index');
const cloudinary=require('cloudinary').v2;
const createProduct=async(req,res)=>{
    req.body.user=req.user.userId;
    const product=await Product.create(req.body);
    res.status(StatusCodes.CREATED).json({product});
}


const getProducts=async(req,res)=>{
    const products=await Product.find();
    res.status(StatusCodes.OK).json({products,count:products.length});
}

const getProduct=async(req,res)=>{
const {id:productId}=req.params;
const product=await Product.findOne({_id:productId}).populate('reviews');
if(!product)throw new customError.NotFoundError(`Product with id ${productId} not Found`);
    res.status(StatusCodes.OK).json({product});
}

const updateProduct=async(req,res)=>{
const {id}=req.params;
const product=await Product.findOneAndUpdate({_id:id},req.body,{new:true,runValidators:true});
if(!product)throw new customError.NotFoundError(`Product with id ${productId} not Found`);
res.status(StatusCodes.OK).json({product});
}

const deleteProduct=async(req,res)=>{
const{id:productId}=req.params;
const product=await Product.findOne({_id:productId});
if(!product)throw new customError.NotFoundError(`Product with id ${productId} not Found`);
await product.remove();
res.status(StatusCodes.OK).json({msg:"Product removed"});
}

const uploadImage=async(req,res)=>{
    const image=req.files.Image;
    const result=await cloudinary.uploader.upload(image.tempFilePath,{
        folder:'E-commerece',
        use_filename:true
    });
    res.status(StatusCodes.CREATED).json({url:result.secure_url});
};


module.exports={getProduct,getProducts,updateProduct,deleteProduct,createProduct,uploadImage};