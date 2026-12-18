const {
    createCategory,
    updateCategory,
    deleteCategory,
    getAllCategories
} = require("../repositry/category.repositry");

const createCategoryService = async (category) => {
    const id = await createCategory(category.name, category.parent_id ?? null);
    return { id };
};

const updateCategoryService = async (id, category) => {
    await updateCategory(id, category.name, category.parent_id ?? null);
    return { message: "Category updated" };
};

const deleteCategoryService = async (id) => deleteCategory(id);
const getAllCategoriesService = async () => getAllCategories();

module.exports = {
    createCategoryService,
    updateCategoryService,
    deleteCategoryService,
    getAllCategoriesService
};
