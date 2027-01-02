const {
    addFavoriteService,
    removeFavoriteService,
    getUserFavoritesService
} = require("../service/favorite.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const addFavoriteController = catchAsync(async (req, res) => {
    await addFavoriteService(req.user.id, Number(req.params.productId));
    return res.status(status.CREATED).json({ message: "Favorite added" });
});

const removeFavoriteController = catchAsync(async (req, res) => {
    await removeFavoriteService(req.user.id, Number(req.params.productId));
    return res.status(status.OK).json({ message: "Favorite removed" });
});

const getUserFavoritesController = catchAsync(async (req, res) => {
    const favorites = await getUserFavoritesService(req.user.id);
    return res.status(status.OK).json({ favorites });
});

module.exports = {
    addFavoriteController,
    removeFavoriteController,
    getUserFavoritesController
};
