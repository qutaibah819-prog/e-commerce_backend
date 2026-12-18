const {
    createOrder,
    cancelOrder,
    getOrderDetails
} = require("../repositry/order.repositry");
const ApiError = require("../utils/apiError");
const { status } = require("http-status");

const createOrderService = async (userId, order) => {
    const result = await createOrder(
        userId,
        order.shipping_address,
        order.payment_method,
        order.items
    );

    if (result.status !== "SUCCESS") {
        throw new ApiError(result.status, status.BAD_REQUEST);
    }

    return result;
};

const cancelOrderService = async (orderId) => {
    const result = await cancelOrder(orderId);

    if (result.status === "ORDER_NOT_FOUND") {
        throw new ApiError("Order not found", status.NOT_FOUND);
    }

    if (result.status === "ALREADY_CANCELLED") {
        throw new ApiError("Order already cancelled", status.CONFLICT);
    }

    if (result.status !== "SUCCESS") {
        throw new ApiError(result.status, status.BAD_REQUEST);
    }

    return result;
};

const getOrderDetailsService = async (orderId) => {
    const result = await getOrderDetails(orderId);

    if (!result.order.length) {
        throw new ApiError("Order not found", status.NOT_FOUND);
    }

    return result;
};

module.exports = {
    createOrderService,
    cancelOrderService,
    getOrderDetailsService
};
