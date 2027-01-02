const config = require("../config/config");
const logger = require('../config/logger');
const {status:httpStatus} = require('http-status');
const ApiError = require('../utils/apiError');

const errorConverter = (err, req, res, next) => {
  let error = err;
  console.log(err)
 let statusCode;
    let message;
    let isOperational = false;
  if (!(error instanceof ApiError)) {
   
    if (error.errorNum) {
      switch (error.errorNum) {
        case 1:
          statusCode = httpStatus.CONFLICT;
          message = 'Duplicate field value entered. Record already exists.';
          isOperational = true;
          break;
        case 2291:
        case 2292:
        case 1400:
        case 12899:
          statusCode = httpStatus.BAD_REQUEST;
          message = 'Invalid input data or related database constraint violated.';
          isOperational = true;
          break;
        default:
          statusCode = httpStatus.INTERNAL_SERVER_ERROR;
          message = 'Database error occurred.';
          isOperational = false;
      }
    } else {
      statusCode = error.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
      message = error.message || httpStatus[statusCode];
      isOperational = error.isOperational || false;
    }
      error = new ApiError( message,statusCode, isOperational, err.stack);


  }

      next(error);

};

const errorHandler = (err, req, res, next) => {
  let { status, message } = err;

  if (config.env === 'production' && !err.isOperational) {
    status = httpStatus.INTERNAL_SERVER_ERROR;
    message = httpStatus[httpStatus.INTERNAL_SERVER_ERROR];
  }

  res.locals.errorMessage = err.message;

  const response = {
    status,
    message,
    ...(config.env === 'development' && { stack: err.stack }),
  };

  if (config.env === 'development') {
    logger.error(err);
  }

  return res.status(status).json(response);
};

module.exports = { errorConverter, errorHandler };
