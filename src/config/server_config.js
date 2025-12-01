require('dotenv').config();

const Sen_Info={
    PORT:process.env.PORT,
    MONGOURL:process.env.MONGOURL,
    JWTSECRET:process.env.JWTSECRET,
    JWT_LIFETIME:process.env.JWT_LIFETIME,
    Cloud_Name:process.env.Cloud_Name,
    API_KEY:process.env.API_Key,
    API_SECRET:process.env.API_Secret
}

module.exports=Sen_Info;