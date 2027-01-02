jest.mock("../../src/repositry/product.repositry");
jest.mock("../../src/repositry/dto.repositry");
jest.mock("../../src/repositry/category.repositry");
jest.mock("../../src/repositry/favorite.repositry");
jest.mock("../../src/repositry/comment.repositry");
jest.mock("../../src/repositry/order.repositry");

const productRepository = require("../../src/repositry/product.repositry");
const dtoRepository = require("../../src/repositry/dto.repositry");
const categoryRepository = require("../../src/repositry/category.repositry");
const favoriteRepository = require("../../src/repositry/favorite.repositry");
const commentRepository = require("../../src/repositry/comment.repositry");
const orderRepository = require("../../src/repositry/order.repositry");

const productService = require("../../src/service/product.service");
const categoryService = require("../../src/service/category.service");
const favoriteService = require("../../src/service/favorite.service");
const commentService = require("../../src/service/comment.service");
const orderService = require("../../src/service/order.service");
const ApiError = require("../../src/utils/apiError");

describe("Product service", () => {
    it("adds a product and returns a success message", async () => {
        productRepository.addProduct.mockResolvedValue("product added");

        await expect(productService.addProductService({ name: "Phone" }))
            .resolves.toEqual({ message: "product added" });
    });

    it("maps product not found to 404", async () => {
        dtoRepository.getProductDetails.mockResolvedValue([]);

        await expect(productService.getProductByIdService(99, null))
            .rejects.toMatchObject({ status: 404 });
    });

    it("rejects invalid repository results", async () => {
        productRepository.deleteProduct.mockResolvedValue(null);

        await expect(productService.deleteProductService(1))
            .rejects.toBeInstanceOf(ApiError);
    });
});

describe("Order service", () => {
    it("creates an order", async () => {
        orderRepository.createOrder.mockResolvedValue({
            order_id: 10,
            total_amount: 500,
            status: "SUCCESS"
        });

        await expect(orderService.createOrderService(1, {
            shipping_address: "Amman",
            payment_method: "CASH",
            items: [{ product_id: 2, quantity: 1 }]
        })).resolves.toMatchObject({ order_id: 10, status: "SUCCESS" });
    });

    it("rejects invalid order updates", async () => {
        orderRepository.getOrderDetails.mockResolvedValue({
            order: [{ USER_ID: 1 }],
            items: []
        });
        orderRepository.updateOrderInfo.mockResolvedValue({ status: "INVALID_UPDATE" });

        await expect(orderService.updateOrderInfoService(10, 1, "Amman", null))
            .rejects.toMatchObject({ status: 400 });
    });

    it("returns order details only when the order exists", async () => {
        orderRepository.getOrderDetails.mockResolvedValue({ order: [], items: [] });

        await expect(orderService.getOrderDetailsService(10, 1))
            .rejects.toMatchObject({ status: 404 });
    });

    it("does not return another user's order", async () => {
        orderRepository.getOrderDetails.mockResolvedValue({
            order: [{ USER_ID: 2 }],
            items: []
        });

        await expect(orderService.getOrderDetailsService(10, 1))
            .rejects.toMatchObject({ status: 404 });
    });
});

describe("Category, favorite and comment services", () => {
    it("creates a category", async () => {
        categoryRepository.createCategory.mockResolvedValue(5);

        await expect(categoryService.createCategoryService({
            name: "Electronics",
            parent_id: null
        })).resolves.toEqual({ id: 5 });
    });

    it("adds a favorite", async () => {
        favoriteRepository.addFavorite.mockResolvedValue(undefined);

        await expect(favoriteService.addFavoriteService(1, 2)).resolves.toBeUndefined();
    });

    it("creates a comment", async () => {
        commentRepository.createComment.mockResolvedValue(7);

        await expect(commentService.createCommentService(1, {
            product_id: 2,
            content: "Great",
            parent_id: null
        })).resolves.toEqual({ id: 7 });
    });
});
