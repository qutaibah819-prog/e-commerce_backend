const {
    addFavorite,
    removeFavorite,
    getUserFavorites
} = require("../repositry/favorite.repositry");

const addFavoriteService = async (userId, productId) => addFavorite(userId, productId);
const removeFavoriteService = async (userId, productId) => removeFavorite(userId, productId);
const getUserFavoritesService = async (userId) => getUserFavorites(userId);

module.exports = {
    addFavoriteService,
    removeFavoriteService,
    getUserFavoritesService
};
