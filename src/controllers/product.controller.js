const {
    addProductService,
    getAllProductsService,
    getProductByIdService,
    updateProductService,
    deleteProductService,
    searchProductsService
} = require("../service/product.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const addProductController = catchAsync(async (req, res) => {
    const result = await addProductService(req.body);
    return res.status(status.CREATED).json(result);
});

const getAllProductsController = catchAsync(async (req, res) => {
    const products = await getAllProductsService();
    return res.status(status.OK).json({ products });
});

const getProductByIdController = catchAsync(async (req, res) => {
    const product = await getProductByIdService(Number(req.params.id));
    return res.status(status.OK).json({ product });
});

const updateProductController = catchAsync(async (req, res) => {
    const result = await updateProductService(Number(req.params.id), req.body);
    return res.status(status.OK).json(result);
});

const deleteProductController = catchAsync(async (req, res) => {
    const result = await deleteProductService(Number(req.params.id));
    return res.status(status.OK).json(result);
});

const searchProductsController = catchAsync(async (req, res) => {
    const products = await searchProductsService(req.query.key || "");
    return res.status(status.OK).json({ products });
});

module.exports = {
    addProductController,
    getAllProductsController,
    getProductByIdController,
    updateProductController,
    deleteProductController,
    searchProductsController
};
