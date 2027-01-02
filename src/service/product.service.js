const {
    addProduct,
    getAllProducts,
    updateProduct,
    deleteProduct,
    searchProducts
} = require("../repositry/product.repositry");
const {
    getProductDetails,
    filterProducts,
    getOverview,
    getRelatedProducts,
    searchSuggestions
} = require("../repositry/dto.repositry");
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

const parsePagination = (offset = 0, limit = 5) => {
    const parsedOffset = Number(offset);
    const parsedLimit = Number(limit);
    if (!Number.isInteger(parsedOffset) || parsedOffset < 0
        || !Number.isInteger(parsedLimit) || parsedLimit < 1) {
        throw new ApiError("Invalid pagination parameters", status.BAD_REQUEST);
    }
    return { offset: parsedOffset, limit: parsedLimit };
};

const getAllProductsService = async (userId, offset, limit) => {
    const pagination = parsePagination(offset, limit);
    return getAllProducts(userId, pagination.offset, pagination.limit);
};

const getProductByIdService = async (id, userId) => {
    const [product] = await getProductDetails(id, userId);
    console.log('product1',product)
    if (!product) {
        throw new ApiError("Product not found", status.NOT_FOUND);
    }
    const relatedProducts = await getRelatedProducts(id, userId, 4);
    return { product, relatedProducts };
};

const updateProductService = async (id, product) => ({
    message: validateResult(await updateProduct(id, product))
});

const deleteProductService = async (id) => ({
    message: validateResult(await deleteProduct(id))
});

const searchProductsService = async (key, userId, offset, limit) => {
    const pagination = parsePagination(offset, limit);
    return searchProducts(key, userId, pagination.offset, pagination.limit);
};

const filterProductsService = async (filters, userId, offset, limit) => {
    const pagination = parsePagination(offset, limit);
    const parseOptionalNumber = (value) => {
        if (value === undefined || value === null || value === "") {
            return null;
        }
        const parsed = Number(value);
        if (!Number.isFinite(parsed)) {
            throw new ApiError("Invalid product filter", status.BAD_REQUEST);
        }
        return parsed;
    };
    return filterProducts(
        parseOptionalNumber(filters.rating),
        parseOptionalNumber(filters.price),
        filters.category || null,
        userId,
        pagination.offset,
        pagination.limit
    );
};

const getOverviewService = async () => {
    const [stats] = await getOverview();
    if (!stats) {
        throw new ApiError("Overview data not found", status.INTERNAL_SERVER_ERROR);
    }
    return stats;
};

const searchSuggestionsService = async (key) => {
    const searchKey = typeof key === "string" ? key.trim() : "";
    if (!searchKey) {
        return [];
    }
    return searchSuggestions(searchKey);
};

module.exports = {
    addProductService,
    getAllProductsService,
    getProductByIdService,
    updateProductService,
    deleteProductService,
    searchProductsService,
    filterProductsService,
    getOverviewService,
    searchSuggestionsService
};
