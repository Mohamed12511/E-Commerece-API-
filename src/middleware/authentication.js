const CustomError=require('../errors/index');
const envInfo=require('../config/server_config');
const {isTokenValid}=require('../utils/index');
const authenticateUser=async (req,res,next)=>{
    if(!req.signedCookies.token)throw new CustomError.UnauthenticatedError("authentication invalid");
    const token=req.signedCookies.token;
    try{
        const {name,userId,role}=isTokenValid({token});
        req.user={name,userId,role};
        next();
    }
    catch(err){
        throw new CustomError.UnauthenticatedError("authentication invalid!!");
    }

};

const authorizePermissions=(...roles)=>{
    return (req,res,next)=>{
        if(!roles.includes(req.user.role))throw new CustomError.unauthorizedError("unauthorized to access this route");
        next();
    }
};

module.exports={authenticateUser,authorizePermissions};