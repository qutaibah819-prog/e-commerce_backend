const express = require("express");
const {
    addProductController,
    getAllProductsController,
    getProductByIdController,
    updateProductController,
    deleteProductController,
    searchProductsController
} = require("../controllers/product.controller");
const { commonAuth, adminAuth } = require("../middlewares/auth");

const router = express.Router();

router.post("/", adminAuth, addProductController);
router.get("/", commonAuth, getAllProductsController);
router.get("/search", commonAuth, searchProductsController);
router.get("/:id", commonAuth, getProductByIdController);
router.put("/:id", adminAuth, updateProductController);
router.delete("/:id", adminAuth, deleteProductController);

module.exports = router;
