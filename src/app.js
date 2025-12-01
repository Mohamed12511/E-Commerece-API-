const express=require('express');
const app=express();
const path=require('path');
const cookieParser=require('cookie-parser');
const morgan=require('morgan');
const DBConnect=require('./config/db/connect');
require('express-async-errors');
const envInfo=require('./config/server_config');

const {PORT,MONGOURL,JWTSECRET,API_KEY,API_SECRET,Cloud_Name}=envInfo;
const cloudinary=require('cloudinary').v2;
const fileUpload = require('express-fileupload');
app.use(fileUpload({ useTempFiles: true }));
cloudinary.config({
    cloud_name:Cloud_Name,
    api_key:API_KEY,
    api_secret:API_SECRET
});
app.use(express.json());
app.use(morgan('tiny'));
app.use(cookieParser(JWTSECRET));
const route=require('./routes/api_routes');

app.use(express.static(path.join(__dirname, 'public')));

// Show API docs as homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'api-docs.html'));
});

app.use('/api',route);
app.get('/',(req,res)=>{
    console.log(req.signedCookies);
    res.json({cookie:req.signedCookies});
});

const errorHandlerMiddleware=require('./middleware/error-handler.js');
const notFoundMiddleware=require('./middleware/not-found');

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const start=async()=>{
    try{
await DBConnect(MONGOURL);
console.log("DB Connected");
app.listen(PORT,()=>console.log(`Server is running on Port ${PORT}...`));
    }catch(err){
        console.log("Error DB Or Port");
    }
}

start();