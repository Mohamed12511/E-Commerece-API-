const mongoose=require('mongoose');

const SingleOrderItemSchema=new mongoose.Schema({
    name:{type:String,required:true},
    image:{type:String,required:true},
    price:{type:String,required:true},
    amount:{type:Number,required:true},
    product:{
        ref:'Product',
        type:mongoose.Types.ObjectId,
        required:true
    }
});
const orderSchema=new mongoose.Schema({
    tax:{type:Number,required:true},
    shippingFee:{type:Number,required:true},
    subtotal:{type:Number,required:true}, // Price * number of products
    total:{type:Number,required:true},    // subtotoal + shippingFee + tax and all things 
    orderItems:[SingleOrderItemSchema],
    status:{type:String,enum:['pending','failed','paid','delivered','canceled'],default:'pending'},
    user:{
        ref:'User',
        type:mongoose.Types.ObjectId,
        required:true
    },
    clientSecret:{type:String,required:true},
    paymentIntentId:{type:String}
},{timestamps:true});



module.exports=mongoose.model('Order',orderSchema);   