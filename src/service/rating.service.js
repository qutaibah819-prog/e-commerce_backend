const { setRating } = require("../repositry/rating.repositry");
const ApiError = require("../utils/apiError");
const { status } = require("http-status");

const setRatingService = async (userId, productId, value) => {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 1 || value > 5) {
        throw new ApiError("Rating must be a number between 1 and 5", status.BAD_REQUEST);
    }
    return setRating(userId, productId, value);
};

module.exports = { setRatingService };
