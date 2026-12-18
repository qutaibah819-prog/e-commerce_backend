const connectDB = require("./config/db")
const app =require('./app');
const config = require("./config/config");
const logger = require("./config/logger");
let server;

const startServer=async()=>{
    await connectDB()
    server=app.listen(config.port,()=>{
        console.log(`Listening to port ${config.port}`)
        logger.info(`Listening to port ${config.port}`)
    })
    
}

startServer()