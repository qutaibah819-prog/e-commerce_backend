const express = require("express");
const { createUserController, createAdminController, updateUserController, getUserByIdController } = require("../controllers/user.controller");


const authLimiter = require("../middlewares/limiter");
const { commonAuth, adminAuth } = require("../middlewares/auth");

const router=express.Router()

router.post('/createUser',authLimiter,createUserController)
router.post('/createAdmin',createAdminController)
router.put('/:userId',commonAuth, updateUserController)
router.get('/:userId',adminAuth, getUserByIdController)

module.exports=router