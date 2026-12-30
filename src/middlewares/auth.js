
const { default: status } = require("http-status");
const apiError = require("../utils/apiError");
const catchAsync = require("../utils/catchAsync");
const jwt=require('jsonwebtoken');
const config = require("../config/config");




const adminAuth=catchAsync(async(req, res,next)=>{
    const adminToken=req.cookies.admin

    if(!adminToken){
        throw new apiError("not allow",status.UNAUTHORIZED)
    }
    
    const decoded=await jwt.verify(adminToken,config.jwt.secret)

    req.admin=decoded
    next()
})



const commonAuth=catchAsync(async(req,res,next)=>{
const token=req.cookies.token; 
 const adminToken=req.cookies.admin
if(!token && !adminToken){
    throw new apiError('unAuthorize you have to login',status.UNAUTHORIZED)
}

if(token){
const decoded=await jwt.verify(token,config.jwt.secret)
req.user=decoded
next()
}else{
     
    const decoded=await jwt.verify(adminToken,config.jwt.secret)
    req.admin=decoded
    next()
}


})

const userAuth=catchAsync(async(req,res,next)=>{
const token=req.cookies.token
if(!token){
    throw new apiError('unAuthorize you have to login',status.UNAUTHORIZED)
}

const decoded=await jwt.verify(token,config.jwt.secret)
req.user=decoded
next()
})


const accessAuth=catchAsync(async(req,res,next)=>{
const accessToken=req.cookies.accessToken
if(!accessToken){
    throw new apiError('unAuthorize you have to login',status.UNAUTHORIZED)
}
const decoded=await jwt.verify(accessToken,config.jwt.secret)
req.checkData=decoded
next()
})



module.exports={commonAuth,adminAuth,userAuth,accessAuth}