const express = require("express");
const {
    addFavoriteController,
    removeFavoriteController,
    getUserFavoritesController
} = require("../controllers/favorite.controller");
const { userAuth } = require("../middlewares/auth");

const router = express.Router();

router.get("/", userAuth, getUserFavoritesController);
router.post("/:productId", userAuth, addFavoriteController);
router.delete("/:productId", userAuth, removeFavoriteController);

module.exports = router;
