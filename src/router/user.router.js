const express = require("express");
const { createUserController, createAdminController, updateUserController, getUserByIdController, getCurrentUserController } = require("../controllers/user.controller");


const authLimiter = require("../middlewares/limiter");
const { commonAuth, userAuth, adminAuth } = require("../middlewares/auth");

const router=express.Router()

router.post('/createUser',authLimiter,createUserController)
router.post('/createAdmin',createAdminController)
router.get('/me',userAuth,getCurrentUserController)
router.put('/',userAuth, updateUserController)
router.get('/:userId',adminAuth, getUserByIdController)

module.exports=router