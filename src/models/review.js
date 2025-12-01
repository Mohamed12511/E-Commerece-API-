const mongoose=require('mongoose');


const reviewSchema=new mongoose.Schema({
    rating:{type:Number,required:true,min:1,max:5},
    title:{type:String,required:true,trim:true,maxlength:100},
    comment:{type:String,required:true},
    user:{ref:'User',type:mongoose.Types.ObjectId,required:true},
    product:{ref:"Product",type:mongoose.Types.ObjectId,required:true}
},{timestamps:true});


reviewSchema.index({product:1,user:1},{unique:true});



reviewSchema.statics.calculateAvgRating=async function(productId){
    const result=await this.aggregate([
        {$match:{product:productId}},
        {$group:{
            _id:null,
        avgRating:{$avg:'$rating'},
        numberOfReviews:{$sum:1}
        }}
    ]);
    let res=result[0];
    try{
    await this.model('Product').findOneAndUpdate({_id:productId},{
        averageRating:Math.ceil(res?.avgRating||0),
        numberOfReviews:(res?.numberOfReviews||0)
    })
}catch(err){
    console.log(err); 
}
}

reviewSchema.post('save',async function () {
    await this.constructor.calculateAvgRating(this.product);
});


reviewSchema.post('remove',async function () {
    await this.constructor.calculateAvgRating(this.product);
});


module.exports=mongoose.model('Review',reviewSchema);   