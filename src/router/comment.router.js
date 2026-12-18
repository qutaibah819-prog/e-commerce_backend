const express = require("express");
const {
    createCommentController,
    updateCommentController,
    deleteCommentController,
    getProductCommentsController
} = require("../controllers/comment.controller");
const { commonAuth } = require("../middlewares/auth");

const router = express.Router();

router.get("/product/:productId", commonAuth, getProductCommentsController);
router.post("/", commonAuth, createCommentController);
router.put("/:id", commonAuth, updateCommentController);
router.delete("/:id", commonAuth, deleteCommentController);

module.exports = router;
