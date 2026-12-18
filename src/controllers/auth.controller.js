const { loginService } = require("../service/auth.service");
const catchAsync = require("../utils/catchAsync");
const {status}=require("http-status");
const { storedToken, createToken } = require("../utils/token.util");
const { compareHashed } = require("../utils/password.util");
const apiError = require("../utils/apiError");


const loginController=catchAsync(async(req,res)=>{
    const userData=req.body
    const loginedUser=await loginService({email:userData.email,password:userData.password})
    await storedToken(res,loginedUser.token,loginedUser.tokenType)
    return res.status(status.OK).json(loginedUser)
})

const logoutController=catchAsync((req,res)=>{
    res.clearCookie('token',{
        httpOnly:true,
        sameSite:'strict',
        path:'/'
    })
    return res.status(status.OK).json({message:"logout successfully"})
})

const checkAdmin=catchAsync(async(req,res)=>{
    const {passKey,phone}=req.body
    // the phone property  can we use it in future  to send sms verfy message
    const userPassKey=req.checkData.passKey
    const isMatch=await compareHashed(passKey,userPassKey)
    if(!isMatch){
        throw new apiError("invalid passKey",status.UNPROCESSABLE_ENTITY)
    }
        const token=await createToken({id:req.checkData.id,role:req.checkData.role,email:req.checkData.email,passKey:userPassKey},'7d')
   await storedToken(res,token,'admin')
    
   
   res.clearCookie('accessToken',{
        httpOnly:true,
        sameSite:'strict',
        path:'/'
    })
       return res.status(status.OK).json({message:'login successfully'})

})
module.exports={loginController,logoutController,checkAdmin}