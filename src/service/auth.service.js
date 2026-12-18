const { loginUserRepositry } = require("../repositry/auth.repositry")
const {  compareHashed } = require("../utils/password.util")
const ApiError=require("../utils/apiError")
const {status}=require("http-status")
const config = require("../config/config")
const {createToken}=require("../utils/token.util")
const loginService=async({email,password})=>{
    const user=await loginUserRepositry(email)
 if(!user){
        throw new ApiError("invalid email or password",status.UNAUTHORIZED)
    }
        const isCorrectPassword=await compareHashed(password,user.PASSWORD_HASH )
    if(!isCorrectPassword){
        throw new ApiError("invalid email or password",status.UNAUTHORIZED)
    }
    if(user.ROLE=='admin'){
        const token=await createToken({id:user.USER_ID,role:user.ROLE,email:user.EMAIL,passKey:user.PASSKEY},`${config.jwt.accessExpirationMinutes}m`)
        
        return {user,token,tokenType:"accessToken"}
   
    }



    const token=await createToken({id:user.USER_ID,role:user.ROLE,email:user.EMAIL},`${config.jwt.refreshExpirationDays}d`)
        
        return {user,token,tokenType:"token"}

}

module.exports={loginService}