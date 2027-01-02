const { setRatingService } = require("../service/rating.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const setRatingController = catchAsync(async (req, res) => {
    await setRatingService(req.user.id, Number(req.params.id), req.body.value);
    return res.status(status.CREATED).json({ message: "Rating submitted" });
});

module.exports = { setRatingController };
