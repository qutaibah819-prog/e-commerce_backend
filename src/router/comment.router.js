const express = require("express");
const {
    createCommentController,
    updateCommentController,
    deleteCommentController,
    getProductCommentsController
} = require("../controllers/comment.controller");
const { userAuth } = require("../middlewares/auth");

const router = express.Router();

router.get("/product/:productId", getProductCommentsController);
router.post("/", userAuth, createCommentController);
router.put("/:id", userAuth, updateCommentController);
router.delete("/:id", userAuth, deleteCommentController);

module.exports = router;
