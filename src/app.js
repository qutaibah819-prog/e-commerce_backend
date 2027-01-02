const express = require("express");
const config=require('./config/config')
const httpStatus=require('http-status')
const cors=require('cors')
const morgan=require('./config/morgan');
const { default: helmet } = require("helmet");
const authLimiter  = require("./middlewares/limiter");
const cookieParser=require('cookie-parser')
const { errorConverter, errorHandler } = require("./middlewares/error");
const compression = require("compression");
const userRouter = require("./router/user.router");
const authRouter=require("./router/auth.router")
const productRouter = require("./router/product.router");
const orderRouter = require("./router/order.router");
const categoryRouter = require("./router/category.router");
const favoriteRouter = require("./router/favorite.router");
const commentRouter = require("./router/comment.router");
const adminRouter = require("./router/admin.router");
const ratingRouter = require("./router/rating.router");
const app=express()
if(config.env!=='test'){
    app.use(morgan.successHandler)
        app.use(morgan.errorHandler)

}



// app.use(helmet())

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(compression());

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
}));
// app.use('/auth',authLimiter)



console.log('oracleData:',config.oracle.password)

app.use('/user',userRouter)
app.use('/auth',authRouter)
app.use('/product',productRouter)
app.use('/products', productRouter)
app.use('/api/products', productRouter)
app.use('/order',orderRouter)
app.use('/orders', orderRouter)
app.use('/admin', adminRouter)
app.use('/category',categoryRouter)
app.use('/favorite',favoriteRouter)
app.use('/comment',commentRouter)
app.use('/rating', ratingRouter)

app.use(errorConverter)
app.use(errorHandler)
module.exports=app