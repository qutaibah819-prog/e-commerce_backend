const {
    createOrderService,
    cancelOrderService,
    getOrderDetailsService
} = require("../service/order.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const createOrderController = catchAsync(async (req, res) => {
    const userId = req.user?.id ?? req.admin?.id;
    const result = await createOrderService(userId, req.body);
    return res.status(status.CREATED).json(result);
});


const cancelOrderController = catchAsync(async (req, res) => {
    const result = await cancelOrderService(Number(req.params.id));
    return res.status(status.OK).json(result);
});

const getOrderDetailsController = catchAsync(async (req, res) => {
    const result = await getOrderDetailsService(Number(req.params.id));
    return res.status(status.OK).json(result);
});

module.exports = {
    createOrderController,
    cancelOrderController,
    getOrderDetailsController
};
