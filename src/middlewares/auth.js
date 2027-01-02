
const { default: status } = require("http-status");
const apiError = require("../utils/apiError");
const catchAsync = require("../utils/catchAsync");
const jwt = require("jsonwebtoken");
const config = require("../config/config");




const adminAuth = catchAsync(async (req, res, next) => {
    const adminToken = req.cookies.admin;

    if (!adminToken) {
        throw new apiError("not allow", status.UNAUTHORIZED);
    }

    const decoded = jwt.verify(adminToken, config.jwt.secret);
    req.admin = decoded;
    next();
});

const userAuth = catchAsync(async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        throw new apiError("unAuthorize you have to login", status.UNAUTHORIZED);
    }

    req.user = jwt.verify(token, config.jwt.secret);
    next();
});

const optionalUserAuth = catchAsync(async (req, res, next) => {
    const token = req.cookies?.token;
    if (!token) {
        req.user = null;
        return next();
    }

    try {
        req.user = jwt.verify(token, config.jwt.secret);
    } catch {
        req.user = null;
    }
    return next();
});

const accessAuth = catchAsync(async (req, res, next) => {
    const accessToken = req.cookies.accessToken;
    if (!accessToken) {
        throw new apiError("unAuthorize you have to login", status.UNAUTHORIZED);
    }
    req.checkData = jwt.verify(accessToken, config.jwt.secret);
    next();
});

module.exports = { adminAuth, userAuth, optionalUserAuth, accessAuth };