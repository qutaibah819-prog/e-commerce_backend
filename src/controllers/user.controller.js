const { createUserService, createAdminService, updateUserService, getUserByIdService } = require('../service/user.service')
const catchAsync = require('../utils/catchAsync')
const status = require('http-status')
const { storedToken } = require('../utils/token.util')
const apiError = require('../utils/apiError')

const createUserController = catchAsync(async (req, res) => {
    const userData = { ...req.body, role: 'user' }
    const createdUser = await createUserService(userData)
    storedToken(res, createdUser.token)
    return res.status(status.status.CREATED).json(createdUser)
})

const createAdminController = catchAsync(async (req, res) => {
    const userData = req.body
    const createdUser = await createAdminService(userData)
    storedToken(res, createdUser.token, 'admin')
    return res.status(status.status.CREATED).json({ ...createdUser, message: 'created Admin' })
})

const updateUserController = catchAsync(async (req, res) => {
    const userData = req.body
    const userId=req.user.id
        const updatedUser = await updateUserService(userId, userData)
    return res.status(status.status.OK).json(updatedUser)
})

const getUserByIdController = catchAsync(async (req, res) => {
    const userId = Number(req.params.userId)
    const user = await getUserByIdService(userId)
    return res.status(status.status.OK).json(user)
})

const getCurrentUserController = catchAsync(async (req, res) => {
   
    const user = await getUserByIdService(Number(req.user.id))

if(!user){
    res.clearCookie('token',{
        httpOnly:true,
        sameSite:'strict',
        path:'/'
    })
    
    throw new apiError('user not found ',status.status.NOT_FOUND)
}
    
    return res.status(status.status.OK).json(user)
})

module.exports = {
    createUserController,
    createAdminController,
    updateUserController,
    getUserByIdController,
    getCurrentUserController
}
