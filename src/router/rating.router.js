
const express = require("express");
const {userAuth}=require('../middlewares/auth')
const {setRatingController}=require('../controllers/rating.controller')
const router=express.Router();



router.post('/setRating/:id',userAuth,setRatingController)

module.exports = router;