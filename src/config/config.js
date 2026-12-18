const Joi = require("joi");
const path =require('path')
const dotenv=require('dotenv');
dotenv.config({ path: path.join(__dirname, '../../.env') });

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string().valid('production', 'development', 'test').required(),
    PORT: Joi.number().default(3000),
    userOracle: Joi.string().required().description('oracle DB username'),
    passwordOracle: Joi.string().required().description('oracle DB password'),
    JWT_SECRET: Joi.string().required().description('JWT secret key'),
    JWT_ACCESS_EXPIRATION_MINUTES: Joi.number().default(30).description('minutes after which access tokens expire'),
    JWT_REFRESH_EXPIRATION_DAYS: Joi.number().default(30).description('days after which refresh tokens expire'),
       JWT_VERIFY_EMAIL_EXPIRATION_MINUTES: Joi.number()
      .default(10)
      .description('minutes after which verify email token expires'),
   
  })
  .unknown();

  const {value,errors}=envVarsSchema.prefs({errors:{label:'key'}}).validate(process.env)

if(errors){
    throw new Error(`config error:  ${errors.message}`)
}

module.exports = {
  env: value.NODE_ENV,
  port: value.PORT,
  oracle: {
    user:value.userOracle,
    password:value.passwordOracle  
  },
  jwt: {
    secret: value.JWT_SECRET,
    accessExpirationMinutes: value.JWT_ACCESS_EXPIRATION_MINUTES,
    refreshExpirationDays: value.JWT_REFRESH_EXPIRATION_DAYS,
    verifyEmailExpirationMinutes: value.JWT_VERIFY_EMAIL_EXPIRATION_MINUTES,
  }
};