const express = require("express");
const { loginController, logoutController, checkAdmin } = require("../controllers/auth.controller");
const authLimiter = require("../middlewares/limiter");
const { accessAuth } = require("../middlewares/auth");


const router=express.Router()

router.post('/login',authLimiter,loginController)
router.post('/logout',logoutController)
router.post('/checkPasskey',accessAuth,checkAdmin)


module.exports=router