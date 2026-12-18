const {
    createCategoryService,
    updateCategoryService,
    deleteCategoryService,
    getAllCategoriesService
} = require("../service/category.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const createCategoryController = catchAsync(async (req, res) => {
    const result = await createCategoryService(req.body);
    return res.status(status.CREATED).json(result);
});

const updateCategoryController = catchAsync(async (req, res) => {
    const result = await updateCategoryService(Number(req.params.id), req.body);
    return res.status(status.OK).json(result);
});

const deleteCategoryController = catchAsync(async (req, res) => {
    await deleteCategoryService(Number(req.params.id));
    return res.status(status.NO_CONTENT).send();
});

const getAllCategoriesController = catchAsync(async (req, res) => {
    const categories = await getAllCategoriesService();
    return res.status(status.OK).json({ categories });
});

module.exports = {
    createCategoryController,
    updateCategoryController,
    deleteCategoryController,
    getAllCategoriesController
};
