const {
    createCommentService,
    updateCommentService,
    deleteCommentService,
    getProductCommentsService
} = require("../service/comment.service");
const catchAsync = require("../utils/catchAsync");
const { status } = require("http-status");

const createCommentController = catchAsync(async (req, res) => {
    const userId = req.user?.id ?? req.admin?.id;
    const result = await createCommentService(userId, req.body);
    return res.status(status.CREATED).json(result);
});

const updateCommentController = catchAsync(async (req, res) => {
    const userId = req.user?.id ?? req.admin?.id;
    const result = await updateCommentService(
        Number(req.params.id),
        userId,
        req.body.content
    );
    return res.status(status.OK).json(result);
});

const deleteCommentController = catchAsync(async (req, res) => {
    const userId = req.user?.id ?? req.admin?.id;
    await deleteCommentService(Number(req.params.id), userId);
    return res.status(status.NO_CONTENT).send();
});

const getProductCommentsController = catchAsync(async (req, res) => {
    const comments = await getProductCommentsService(Number(req.params.productId));
    return res.status(status.OK).json({ comments });
});

module.exports = {
    createCommentController,
    updateCommentController,
    deleteCommentController,
    getProductCommentsController
};
