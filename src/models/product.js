const mongoose=require('mongoose');


const productSchema=new mongoose.Schema({
    name:{type:String,required:true,minlength:5,maxlength:100,trim:true},
    price:{type:Number,required:true,default:0},
    description:{type:String,required:true,maxlength:1000},
    image:{type:String},
    category:{type:String,required:true,enum:['office','kitchen','bedroom']},
    company:{type:String,required:true,enum:['ikea','liddy','marcos']},
    colors:{type:[String],required:true,default:['#222']},
    featured:{type:Boolean,default:false},
    freeShipping:{type:Boolean,default:false},
    inventory:{type:Number,required:true,default:15},
    averageRating:{type:Number,default:0},
    numberOfReviews:{type:Number,default:0},
    user:{ref:'User',type:mongoose.Types.ObjectId,required:true}
},{timestamps:true,toJSON:{virtuals:true},toObject:{virtuals:true}});


productSchema.virtual('reviews',{
    ref:'Review',
    localField:'_id',
    foreignField:'product',
    justOne:false
});

productSchema.pre('remove',async function(){
    await this.model('Review').deleteMany({product:this._id});
});

module.exports=mongoose.model('Product',productSchema);   