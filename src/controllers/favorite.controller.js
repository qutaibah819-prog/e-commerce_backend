const {
    addFavoriteService,
    removeFavoriteService,
    getUserFavoritesService
} = require("../service/favorite.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const addFavoriteController = catchAsync(async (req, res) => {
    const userId = req.user?.id ?? req.admin?.id;
    await addFavoriteService(userId, Number(req.params.productId));
    return res.status(status.CREATED).json({ message: "Favorite added" });
});

const removeFavoriteController = catchAsync(async (req, res) => {
    const userId = req.user?.id ?? req.admin?.id;
    await removeFavoriteService(userId, Number(req.params.productId));
    return res.status(status.OK).json({ message: "Favorite removed" });
});

const getUserFavoritesController = catchAsync(async (req, res) => {
    const userId = req.user?.id ?? req.admin?.id;
    const favorites = await getUserFavoritesService(userId);
    return res.status(status.OK).json({ favorites });
});

module.exports = {
    addFavoriteController,
    removeFavoriteController,
    getUserFavoritesController
};
