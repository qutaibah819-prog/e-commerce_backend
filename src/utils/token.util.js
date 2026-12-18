const jwt = require("jsonwebtoken")
const config=require('../config/config')


const createToken=async(user,expiresIn)=>{
    const generatedToekn=await jwt.sign(user,config.jwt.secret,{expiresIn})
    return generatedToekn
}

const storedToken=(res,token,placeStore="token",)=>{
res.cookie(placeStore,token,{
    httpOnly:true,
     sameSite: "strict",
     maxAge: config.jwt.refreshExpirationDays * 24 * 60 * 60 * 1000
})
}

module.exports={
    createToken,
    storedToken
}