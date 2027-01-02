jest.mock("../../src/repositry/auth.repositry");
jest.mock("../../src/repositry/user.repositry");
jest.mock("../../src/utils/password.util");
jest.mock("../../src/utils/token.util");

const authRepository = require("../../src/repositry/auth.repositry");
const userRepository = require("../../src/repositry/user.repositry");
const passwordUtil = require("../../src/utils/password.util");
const tokenUtil = require("../../src/utils/token.util");
const { loginService } = require("../../src/service/auth.service");
const jwt = require("jsonwebtoken");
const { optionalUserAuth } = require("../../src/middlewares/auth");
const {
    createUserService,
    updateUserService,
    getUserByIdService
} = require("../../src/service/user.service");
const ApiError = require("../../src/utils/apiError");

describe("Authentication service", () => {
    it("logs in a valid user", async () => {
        authRepository.loginUserRepositry.mockResolvedValue({
            USER_ID: 1,
            EMAIL: "user@example.com",
            PASSWORD_HASH: "hashed",
            ROLE: "user"
        });
        passwordUtil.compareHashed.mockResolvedValue(true);
        tokenUtil.createToken.mockResolvedValue("token");

        await expect(loginService({
            email: "user@example.com",
            password: "password"
        })).resolves.toMatchObject({ token: "token", tokenType: "token" });
    });

    it("rejects an unknown email", async () => {
        authRepository.loginUserRepositry.mockResolvedValue(null);

        await expect(loginService({
            email: "missing@example.com",
            password: "password"
        })).rejects.toBeInstanceOf(ApiError);
    });

    it("rejects an invalid password", async () => {
        authRepository.loginUserRepositry.mockResolvedValue({
            USER_ID: 1,
            EMAIL: "user@example.com",
            PASSWORD_HASH: "hashed",
            ROLE: "user"
        });
        passwordUtil.compareHashed.mockResolvedValue(false);

        await expect(loginService({
            email: "user@example.com",
            password: "wrong"
        })).rejects.toMatchObject({ status: 401 });
    });
});

describe("User service", () => {
    it("creates a user", async () => {
        passwordUtil.hashed.mockResolvedValue("hashed");
        userRepository.createUser.mockResolvedValue(10);
        tokenUtil.createToken.mockResolvedValue("token");

        await expect(createUserService({
            username: "Qutaibah",
            email: "user@example.com",
            password: "password",
            role: "user"
        })).resolves.toMatchObject({ userId: 10, token: "token" });
    });

    describe("Optional user authentication", () => {
        it("continues anonymously when the user token is missing", () => {
            const req = { cookies: {} };
            const next = jest.fn();

            optionalUserAuth(req, {}, next);

            expect(req.user).toBeNull();
            expect(next).toHaveBeenCalledTimes(1);
        });

        it("continues anonymously when the user token is invalid", () => {
            const req = { cookies: { token: "invalid-token" } };
            const next = jest.fn();

            optionalUserAuth(req, {}, next);

            expect(req.user).toBeNull();
            expect(next).toHaveBeenCalledTimes(1);
        });

        it("sets the decoded user for a valid token", () => {
            const user = { id: 7 };
            const req = {
                cookies: { token: jwt.sign(user, process.env.JWT_SECRET) }
            };
            const next = jest.fn();

            optionalUserAuth(req, {}, next);

            expect(req.user).toMatchObject(user);
            expect(next).toHaveBeenCalledTimes(1);
        });
    });

    it("updates a user", async () => {
        userRepository.updateUser.mockResolvedValue(undefined);

        await expect(updateUserService(10, {
            username: "Updated",
            phone: "123"
        })).resolves.toEqual({
            userId: 10,
            username: "Updated",
            phone: "123"
        });
    });

    it("returns 404 for a missing user", async () => {
        userRepository.getUserById.mockResolvedValue(null);

        await expect(getUserByIdService(999))
            .rejects.toMatchObject({ status: 404 });
    });
});
