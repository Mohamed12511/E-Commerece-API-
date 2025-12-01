const createUserToken=(user)=>{
    const tokenUser={name:user.name,userId:user._id,role:user.role};
    return tokenUser;
}

module.exports={createUserToken};