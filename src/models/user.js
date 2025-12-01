const mongoose=require('mongoose');
const validator=require('validator');
const bcrypt=require('bcryptjs');

const UserSchema=new mongoose.Schema({
    name:{type:String,required:true,minlength:5,maxlength:25},
    email:{
        type:String,
        unique:true,
        required:true,
        minlength:10,
        maxlength:25,
        validate:[validator.isEmail,'Please Enter Valid Email']
    },
    password:{type:String,required:true,minlength:6,maxlength:25},
    role:{type:String,enum:['admin','user'],default:'user'}
});

UserSchema.pre('save',async function(){
if(!this.isModified('password'))return;
const salt=await bcrypt.genSalt(10);
this.password=await bcrypt.hash(this.password,salt);
});

UserSchema.methods.comparePasswords=async function(pass){
const isMatch=await bcrypt.compare(pass,this.password);
return isMatch;
};



module.exports=mongoose.model('User',UserSchema);   