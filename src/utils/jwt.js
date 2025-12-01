const envInfo=require('../config/server_config');
const {JWT_LIFETIME,JWTSECRET}=envInfo;
const jwt=require('jsonwebtoken');

const{StatusCodes}=require('http-status-codes');

const createJWT= function({payload}){
const token=jwt.sign(payload,JWTSECRET,{expiresIn:JWT_LIFETIME});
return token;
};

const attachCookiesToResponse=({res,user})=>{
    const token=createJWT({payload:user});
    res.cookie('token',token,{
        secure:process.env.NODE_ENV==='production',
        httpOnly:true,
        maxAge:1000*60*60*24,
        signed:true
    });
};

const isTokenValid=({token})=>jwt.verify(token,JWTSECRET);
module.exports={createJWT,isTokenValid,attachCookiesToResponse};