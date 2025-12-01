const User=require('../models/user');
const {StatusCodes}=require('http-status-codes');
const customError=require('../errors/index');
const {attachCookiesToResponse,createUserToken,checkPermissions}=require('../utils/index');
const Product=require('../models/product');
const Order=require('../models/order');

const fakeStripeAPI=async(amount,currency)=>{
    const client_secret="someRandomValue";
    return {client_secret,amount};
}


const createOrder=async(req,res)=>{
const {orderItems:Items,shippingFee,tax,image}=req.body;
if(!Items||Items.length<1)throw new customError.BadRequestError("Please Provide items");
if(!shippingFee||!tax)throw new customeError.BadRequestError("Please Provide shippingFee & tax");

let orderItems=[];
let subtotal=0;

for(const item of Items){
    const dbProduct=await Product.findOne({_id:item.product});
    if(!dbProduct) throw new customError.NotFoundError(`Product with id ${item.product} not found`);
    const {name,price,image,_id}=dbProduct;
    const singleOrderItem={
        amount:item.amount,
        name,
        price,
        image,
        product:_id
    };
    subtotal+=singleOrderItem.amount*price;
    orderItems.push(singleOrderItem);
};
const total=subtotal+shippingFee+tax;
const paymentIntent=await fakeStripeAPI({
    amount:total,
    currency:'usd'
});
const client_secret=paymentIntent.client_secret;
const order=await Order.create({
    clientSecret:client_secret
    ,orderItems,
    subtotal,
    total,
    shippingFee,
    tax,
    user:req.user.userId
});
res.status(StatusCodes.CREATED).json({order,clientSecret:client_secret});
}


const getOrders=async(req,res)=>{
const orders=await Order.find({});
res.status(StatusCodes.OK).json({orders,count:orders.length});
}

const getOrder=async(req,res)=>{
    const {id:orderId}=req.params;
    const order=await Order.findOne({_id:orderId});
    if(!order)throw new customError.NotFoundError(`Order with id ${orderId} not found`);
    checkPermissions(req.user,order.user);
res.status(StatusCodes.OK).json({order});
}

const updateOrder=async(req,res)=>{
    const {id:orderId}=req.params;
    const {paymentIntentId}=req.body;
    const order=await Order.findOne({_id:orderId});
    if(!order)throw new customError.NotFoundError(`Order with id ${orderId} not found`);
    checkPermissions(req.user,order.user);
    order.paymentIntentId=paymentIntentId;
    order.status='paid';
    await order.save();
    res.status(StatusCodes.OK).json({order});
}

const getCurrentUserOrders=async(req,res)=>{
const {userId}=req.user;
const orders=await Order.find({user:userId});
res.status(StatusCodes.OK).json({orders,count:orders.length});
};
module.exports={getOrder,getOrders,updateOrder,getCurrentUserOrders,createOrder};