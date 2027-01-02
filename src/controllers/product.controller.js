const {
    addProductService,
    getAllProductsService,
    getProductByIdService,
    updateProductService,
    deleteProductService,
    searchProductsService,
    filterProductsService,
    getOverviewService,
    searchSuggestionsService
} = require("../service/product.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const addProductController = catchAsync(async (req, res) => {
    const result = await addProductService(req.body);
    return res.status(status.CREATED).json(result);
});

const getAllProductsController = catchAsync(async (req, res) => {
    const products = await getAllProductsService(
        req.user?.id || null,
        req.query.offset,
        req.query.limit
    );
    return res.status(status.OK).json({ products });
});

const getProductByIdController = catchAsync(async (req, res) => {
    const result = await getProductByIdService(
        Number(req.params.id),
        req.user?.id || null
    );
    return res.status(status.OK).json(result);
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
    const products = await searchProductsService(
        req.query.key || "",
        req.user?.id || null,
        req.query.offset,
        req.query.limit
    );
    return res.status(status.OK).json({ products });
});

const filterProductsController = catchAsync(async (req, res) => {
    const products = await filterProductsService(
        req.query,
        req.user?.id || null,
        req.query.offset,
        req.query.limit
    );
    return res.status(status.OK).json({ products });
});

const getAdminOverviewController = catchAsync(async (req, res) => {
    const stats = await getOverviewService();
    return res.status(status.OK).json({ stats });
});

const getPublicOverviewController = catchAsync(async (req, res) => {
    const stats = await getOverviewService();
    return res.status(status.OK).json({ stats });
});

const searchSuggestionsController = catchAsync(async (req, res) => {
    const suggestions = await searchSuggestionsService(req.query.key);
    return res.status(status.OK).json(suggestions);
});

module.exports = {
    addProductController,
    getAllProductsController,
    getProductByIdController,
    updateProductController,
    deleteProductController,
    searchProductsController,
    filterProductsController,
    getAdminOverviewController,
    getPublicOverviewController,
    searchSuggestionsController
};
