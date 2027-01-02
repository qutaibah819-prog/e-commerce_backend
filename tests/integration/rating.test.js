jest.mock("../../src/middlewares/auth", () => {
    const passAuth = (req, res, next) => {
        req.user = { id: 1 };
        next();
    };
    return {
        userAuth: passAuth,
        optionalUserAuth: passAuth,
        adminAuth: passAuth,
        accessAuth: passAuth
    };
});

jest.mock("../../src/repositry/rating.repositry");

const request = require("supertest");
const app = require("../../src/app");
const ratingRepository = require("../../src/repositry/rating.repositry");

describe("Product rating API", () => {
    it("submits a rating for the authenticated user and product", async () => {
        ratingRepository.setRating.mockResolvedValue(undefined);

        const response = await request(app)
            .post("/api/products/42/rate")
            .send({ value: 4 });

        expect(response.status).toBe(201);
        expect(response.body).toEqual({ message: "Rating submitted" });
        expect(ratingRepository.setRating).toHaveBeenCalledWith(1, 42, 4);
    });

    it("rejects ratings outside the allowed range", async () => {
        const response = await request(app)
            .post("/api/products/42/rate")
            .send({ value: 6 });

        expect(response.status).toBe(400);
        expect(ratingRepository.setRating).not.toHaveBeenCalled();
    });
});
