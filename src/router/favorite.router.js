const express = require("express");
const {
    addFavoriteController,
    removeFavoriteController,
    getUserFavoritesController
} = require("../controllers/favorite.controller");
const { commonAuth } = require("../middlewares/auth");

const router = express.Router();

router.get("/", commonAuth, getUserFavoritesController);
router.post("/:productId", commonAuth, addFavoriteController);
router.delete("/:productId", commonAuth, removeFavoriteController);

module.exports = router;
