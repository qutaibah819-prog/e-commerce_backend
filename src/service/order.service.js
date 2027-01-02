const {
    createOrder,
    getUserOrders,
    getOrderDetails,
    updateOrderInfo,
    removeOrderItem,
    deleteOrder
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

const parsePagination = (offset = 0, limit = 5) => {
    const parsedOffset = Number(offset);
    const parsedLimit = Number(limit);
    if (!Number.isInteger(parsedOffset) || parsedOffset < 0
        || !Number.isInteger(parsedLimit) || parsedLimit < 1) {
        throw new ApiError("Invalid pagination parameters", status.BAD_REQUEST);
    }
    return { offset: parsedOffset, limit: parsedLimit };
};

const getUserOrdersService = async (userId, offset, limit) => {
    const pagination = parsePagination(offset, limit);
    return getUserOrders(userId, pagination.offset, pagination.limit);
};

const getOrderDetailsService = async (orderId, userId) => {
    const result = await getOrderDetails(orderId);

    if (!result.order.length) {
        throw new ApiError("Order not found", status.NOT_FOUND);
    }
    const order = result.order[0];
    const ownerId = order.user_id ?? order.USER_ID;
    if (Number(ownerId) !== Number(userId)) {
        throw new ApiError("Order not found", status.NOT_FOUND);
    }

    return { order, items: result.items };
};

const assertOrderOwner = async (orderId, userId) => {
    const result = await getOrderDetails(orderId);
    const order = result.order[0];
    if (!order) {
        throw new ApiError("Order not found", status.NOT_FOUND);
    }
    const ownerId = order.user_id ?? order.USER_ID;
    if (Number(ownerId) !== Number(userId)) {
        throw new ApiError("Order not found", status.NOT_FOUND);
    }
};

const validateOrderOperation = (result) => {
    if (result.status === "ORDER_NOT_FOUND" || result.status === "ORDER_ITEM_NOT_FOUND") {
        throw new ApiError("Order not found", status.NOT_FOUND);
    }
    if (result.status !== "SUCCESS") {
        throw new ApiError(result.status, status.BAD_REQUEST);
    }
    return result;
};

const updateOrderInfoService = async (orderId, userId, shippingAddress, paymentMethod) => {
    await assertOrderOwner(orderId, userId);
    return validateOrderOperation(await updateOrderInfo(orderId, shippingAddress, paymentMethod));
};

const removeOrderItemService = async (orderId, orderItemId, userId) => {
    await assertOrderOwner(orderId, userId);
    return validateOrderOperation(await removeOrderItem(orderId, orderItemId));
};

const deleteOrderService = async (orderId, userId) => {
    await assertOrderOwner(orderId, userId);
    return validateOrderOperation(await deleteOrder(orderId));
};

module.exports = {
    createOrderService,
    getUserOrdersService,
    getOrderDetailsService,
    updateOrderInfoService,
    removeOrderItemService,
    deleteOrderService
};
