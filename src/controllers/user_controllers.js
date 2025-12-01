const User=require('../models/user');
const {StatusCodes}=require('http-status-codes');
const customError=require('../errors/index');
const {attachCookiesToResponse,createUserToken,checkPermissions}=require('../utils/index');
const getUsers=async(req,res)=>{
    const users=await User.find({role:'user'},{password:0});
    res.status(StatusCodes.OK).json({users});
}

const getUser=async(req,res)=>{
    const {id:userId}=req.params
    const user=await User.findOne({_id:userId},{password:0});
    if(!user) throw new customError.NotFoundError(`not user with id ${userId}`);
    checkPermissions(req.user,userId);
    res.status(StatusCodes.OK).json({user});
}

const updateUser=async(req,res)=>{
    const {name,email}=req.body;
    if(!name||!email)throw new customError.BadRequestError("Please Provide all values");
    const user=await User.findOneAndUpdate({_id:req.user.userId},{name,email}, { new: true, runValidators: true });
    const userToken=createUserToken(user);
    attachCookiesToResponse({res,user:userToken});
    res.status(StatusCodes.OK).json({user:userToken});
}

const updateUserPassword=async(req,res)=>{
    const {oldPassword,newPassword}=req.body;
    if(!oldPassword||!newPassword)throw new customError.BadRequestError("Prive old and new password");
    const {userId}=req.user;
    const user=await User.findOne({_id:userId});
    const isMatch=await user.comparePasswords(oldPassword);
    if(!isMatch)throw new customError.unauthorizedError("unauthorized");
    user.password=newPassword;
    await user.save({ validateBeforeSave: true });
    res.status(StatusCodes.OK).json({msg:"Success User Updated"});
}

const showCurrentUser=async(req,res)=>{
    res.status(StatusCodes.OK).json({user:req.user});
}

module.exports={getUsers,getUser,updateUser,updateUserPassword,showCurrentUser};