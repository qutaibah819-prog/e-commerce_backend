const {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts
} = require("../repositry/product.repositry");
const ApiError = require("../utils/apiError");
const { status } = require("http-status");

const validateResult = (message) => {
    if (typeof message !== "string" || !message) {
        throw new ApiError("Product operation failed", status.INTERNAL_SERVER_ERROR);
    }
    if (message === "product not found") {
        throw new ApiError("Product not found", status.NOT_FOUND);
    }
    if (message && message.startsWith("Error:")) {
        throw new ApiError(message, status.INTERNAL_SERVER_ERROR, false);
    }
    return message;
};

const addProductService = async (product) => ({
    message: validateResult(await addProduct(product))
});

const getAllProductsService = async () => getAllProducts();

const getProductByIdService = async (id) => {
    const [product] = await getProductById(id);
    if (!product) {
        throw new ApiError("Product not found", status.NOT_FOUND);
    }
    return product;
};

const updateProductService = async (id, product) => ({
    message: validateResult(await updateProduct(id, product))
});

const deleteProductService = async (id) => ({
    message: validateResult(await deleteProduct(id))
});

const searchProductsService = async (key) => searchProducts(key);

module.exports = {
    addProductService,
    getAllProductsService,
    getProductByIdService,
    updateProductService,
    deleteProductService,
    searchProductsService
};
