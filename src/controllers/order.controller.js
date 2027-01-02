const {
    createOrderService,
    getUserOrdersService,
    getOrderDetailsService,
    updateOrderInfoService,
    removeOrderItemService,
    deleteOrderService
} = require("../service/order.service");
const catchAsync = require("../utils/catchAsync");
const ApiError = require("../utils/apiError");
const { status } = require("http-status");

const createOrderController = catchAsync(async (req, res) => {
    const result = await createOrderService(req.user.id, req.body);
    return res.status(status.CREATED).json(result);
});

const getUserOrdersController = catchAsync(async (req, res) => {
    const orders = await getUserOrdersService(req.user.id, req.query.offset, 5);
    return res.status(status.OK).json({ orders });
});

const deleteOrderController = catchAsync(async (req, res) => {
    const result = await deleteOrderService(Number(req.params.id), req.user.id);
    return res.status(status.OK).json(result);
});

const getOrderDetailsController = catchAsync(async (req, res) => {
    const result = await getOrderDetailsService(Number(req.params.id), req.user.id);
    return res.status(status.OK).json(result);
});

const updateOrderController = catchAsync(async (req, res) => {
    const { shipping_address: shippingAddress, payment_method: paymentMethod } = req.body;
    if (shippingAddress === undefined && paymentMethod === undefined) {
        throw new ApiError(
            "Shipping address or payment method is required",
            status.BAD_REQUEST
        );
    }
    const result = await updateOrderInfoService(
        Number(req.params.id),
        req.user.id,
        shippingAddress ?? null,
        paymentMethod ?? null
    );
    return res.status(status.OK).json(result);
});

const removeOrderItemController = catchAsync(async (req, res) => {
    const result = await removeOrderItemService(
        Number(req.params.id),
        Number(req.params.itemId),
        req.user.id
    );
    return res.status(status.OK).json(result);
});

module.exports = {
    createOrderController,
    getUserOrdersController,
    getOrderDetailsController,
    updateOrderController,
    removeOrderItemController,
    deleteOrderController
};
