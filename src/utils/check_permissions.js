const CustomerErorr=require('../errors/index');
const {StatusCodes}=require('http-status-codes');

const checkPermissions=(userRequest,resourseId)=>{
    if(userRequest.role==='admin')return;
    if(userRequest.userId===resourseId.toString())return;
    throw new CustomerErorr.unauthorizedError("Not authorized to access that route");
}
module.exports={checkPermissions};