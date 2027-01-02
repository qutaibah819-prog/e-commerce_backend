const { createUser, createAdmin, updateUser, getUserById } = require("../repositry/user.repositry")
const { hashed } = require("../utils/password.util")
const { createToken } = require("../utils/token.util")
const config = require("../config/config")
const ApiError = require("../utils/apiError")
const status = require("http-status")

const createUserService = async (user) => {
    const hashedPassword = await hashed(user.password)
    const createdUserId = await createUser({ ...user, password: hashedPassword })
    const token = await createToken({ id: createdUserId, role: user.role, email: user.email }, `${config.jwt.refreshExpirationDays}d`)

    return { username: user.username, userId: createdUserId, email: user.email, token }
}

const createAdminService = async (user) => {
    const hashedPassword = await hashed(user.password)
    const hashedPassKey = await hashed(user.passKey)
    const createdUserId = await createAdmin({ ...user, password: hashedPassword, passKey: hashedPassKey })
    const token = await createToken({ id: createdUserId, role: user.role, email: user.email }, '7d')

    return { username: user.username, userId: createdUserId, email: user.email, token }
}

const updateUserService = async (userId, userData) => {
    await updateUser(userId, userData)
    return { userId, ...userData }
}

const getUserByIdService = async (userId) => {
    const user = await getUserById(userId)
    if (!user) {
        console.log('resdata',userId)
        throw new ApiError("User not found", status.status.NOT_FOUND)
    }
    return { userId, ...user }
}

module.exports = {
    createUserService,
    createAdminService,
    updateUserService,
    getUserByIdService
}
