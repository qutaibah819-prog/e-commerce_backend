const express = require("express");
const {
    addProductController,
    getAllProductsController,
    getProductByIdController,
    updateProductController,
    deleteProductController,
    searchProductsController,
    filterProductsController,
    getPublicOverviewController,
    searchSuggestionsController
} = require("../controllers/product.controller");
const { setRatingController } = require("../controllers/rating.controller");
const { optionalUserAuth, adminAuth, userAuth } = require("../middlewares/auth");

const router = express.Router();

router.post("/", adminAuth, addProductController);
router.get("/", optionalUserAuth, getAllProductsController);
router.get("/filter", optionalUserAuth, filterProductsController);
router.get("/suggestions", searchSuggestionsController);
router.get("/overview", getPublicOverviewController);
router.get("/search", optionalUserAuth, searchProductsController);
router.post("/:id/rate", userAuth, setRatingController);
router.get("/:id", optionalUserAuth, getProductByIdController);
router.put("/:id", adminAuth, updateProductController);
router.delete("/:id", adminAuth, deleteProductController);

module.exports = router;
