const express = require("express");
const {
    createCategoryController,
    updateCategoryController,
    deleteCategoryController,
    getAllCategoriesController
} = require("../controllers/category.controller");
const { adminAuth, commonAuth } = require("../middlewares/auth");

const router = express.Router();

router.post("/",adminAuth, createCategoryController);
router.get("/", commonAuth, getAllCategoriesController);
router.put("/:id",adminAuth, updateCategoryController);
router.delete("/:id",adminAuth, deleteCategoryController);
module.exports = router;
