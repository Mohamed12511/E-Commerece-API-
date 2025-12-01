const User=require('../models/user');
const {StatusCodes}=require('http-status-codes');
const customError=require('../errors/index');
const {attachCookiesToResponse,createUserToken}=require('../utils/index');

const register=async(req,res)=>{
    const {email,name,password}=req.body;
    const cnt=await User.countDocuments({});
    const role=(!cnt)?'admin':'user';
    const user=await User.create({email,name,password,role});
    const tokenUser=createUserToken(user);
    attachCookiesToResponse({res,user:tokenUser});

    res.status(StatusCodes.CREATED).json({user:tokenUser});
};

const login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email||!password)throw new customError.BadRequestError("provide email and password");
    const user=await User.findOne({email});
    if(!user)throw new customError.UnauthenticatedError("invalid credantails");
    const isMatch=await user.comparePasswords(password);
    if(!isMatch)throw new customError.UnauthenticatedError("invalid credantails");
    const tokenUser=createUserToken(user);
    attachCookiesToResponse({res,user:tokenUser});
    res.status(StatusCodes.OK).json({user:tokenUser});
};

const logout=(req,res)=>{
    res.clearCookie('token');
    res.status(StatusCodes.OK).json({msg:"Cookie deleted successfully"});
};

module.exports={register,login,logout};