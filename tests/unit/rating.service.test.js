jest.mock("../../src/repositry/rating.repositry");

const ratingRepository = require("../../src/repositry/rating.repositry");
const { setRatingService } = require("../../src/service/rating.service");

describe("Rating service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("sets a rating when the value is between 1 and 5", async () => {
        ratingRepository.setRating.mockResolvedValue(undefined);

        await expect(setRatingService(1, 2, 4)).resolves.toBeUndefined();
        expect(ratingRepository.setRating).toHaveBeenCalledWith(1, 2, 4);
    });

    it.each([0, 6, "4", NaN, Infinity, null])("rejects invalid rating value %p", async (value) => {
        await expect(setRatingService(1, 2, value)).rejects.toMatchObject({ status: 400 });
        expect(ratingRepository.setRating).not.toHaveBeenCalled();
    });
});
