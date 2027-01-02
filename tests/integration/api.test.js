jest.mock("../../src/middlewares/auth", () => ({
    userAuth: (req, res, next) => {
        req.user = { id: 1, role: "user" };
        next();
    },
    optionalUserAuth: (req, res, next) => {
        req.user = { id: 1, role: "user" };
        next();
    },
    adminAuth: (req, res, next) => {
        req.admin = { id: 1, role: "admin" };
        next();
    },
    accessAuth: (req, res, next) => {
        req.checkData = { id: 1, role: "admin" };
        next();
    }
}));

jest.mock("../../src/repositry/product.repositry");
jest.mock("../../src/repositry/dto.repositry");
jest.mock("../../src/repositry/category.repositry");
jest.mock("../../src/repositry/favorite.repositry");
jest.mock("../../src/repositry/comment.repositry");
jest.mock("../../src/repositry/order.repositry");
jest.mock("../../src/repositry/user.repositry");

const request = require("supertest");
const app = require("../../src/app");
const productRepository = require("../../src/repositry/product.repositry");
const dtoRepository = require("../../src/repositry/dto.repositry");
const categoryRepository = require("../../src/repositry/category.repositry");
const favoriteRepository = require("../../src/repositry/favorite.repositry");
const commentRepository = require("../../src/repositry/comment.repositry");
const orderRepository = require("../../src/repositry/order.repositry");
const userRepository = require("../../src/repositry/user.repositry");

describe("Store API integration", () => {
    it("GET /user/me returns the authenticated user without accepting a client-supplied ID", async () => {
        userRepository.getUserById.mockResolvedValue({
            username: "Qutaibah",
            email: "user@example.com",
            role: "user"
        });

        const response = await request(app).get("/user/me");

        expect(response.status).toBe(200);
        expect(userRepository.getUserById).toHaveBeenCalledWith(1);
        expect(response.body).toMatchObject({
            userId: 1,
            username: "Qutaibah",
            email: "user@example.com"
        });
    });

    it("GET /product returns products", async () => {
        productRepository.getAllProducts.mockResolvedValue([
            { ID: 1, NAME: "Phone" }
        ]);

        const response = await request(app).get("/product");

        expect(response.status).toBe(200);
        expect(response.body.products).toHaveLength(1);
    });

    it("GET /products passes identity and pagination to the product listing", async () => {
        productRepository.getAllProducts.mockResolvedValue([]);

        const response = await request(app).get("/products?offset=2&limit=3");

        expect(response.status).toBe(200);
        expect(productRepository.getAllProducts).toHaveBeenCalledWith(1, 2, 3);
    });

    it("POST /product validates and creates products", async () => {
        productRepository.addProduct.mockResolvedValue("product added");

        const response = await request(app)
            .post("/product")
            .send({
                category_id: 1,
                name: "Phone",
                price: 500,
                stock: 10
            });

        expect(response.status).toBe(201);
        expect(response.body.message).toBe("product added");
    });

    it("GET /category returns categories", async () => {
        categoryRepository.getAllCategories.mockResolvedValue([
            { ID: 1, NAME: "Electronics" }
        ]);

        const response = await request(app).get("/category");

        expect(response.status).toBe(200);
        expect(response.body.categories[0].NAME).toBe("Electronics");
    });

    it("POST /favorite/:productId adds a favorite", async () => {
        favoriteRepository.addFavorite.mockResolvedValue(undefined);

        const response = await request(app).post("/favorite/2");

        expect(response.status).toBe(201);
        expect(response.body.message).toBe("Favorite added");
    });

    it("GET /comment/product/:productId returns comments", async () => {
        commentRepository.getProductComments.mockResolvedValue([
            { ID: 1, CONTENT: "Great" }
        ]);

        const response = await request(app).get("/comment/product/2");

        expect(response.status).toBe(200);
        expect(response.body.comments[0].CONTENT).toBe("Great");
    });

    it("POST /order creates an order", async () => {
        orderRepository.createOrder.mockResolvedValue({
            order_id: 10,
            total_amount: 500,
            status: "SUCCESS"
        });

        const response = await request(app)
            .post("/order")
            .send({
                shipping_address: "Amman",
                payment_method: "CASH",
                items: [{ product_id: 2, quantity: 1 }]
            });

        expect(response.status).toBe(201);
        expect(response.body.order_id).toBe(10);
    });

    it("GET /product/999 returns a not-found response", async () => {
        dtoRepository.getProductDetails.mockResolvedValue([]);

        const response = await request(app).get("/product/999");

        expect(response.status).toBe(404);
    });
});
