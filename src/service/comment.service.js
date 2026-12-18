const {
    createComment,
    updateComment,
    deleteComment,
    getProductComments
} = require("../repositry/comment.repositry");

const createCommentService = async (userId, comment) => {
    const id = await createComment(
        userId,
        comment.product_id,
        comment.content,
        comment.parent_id ?? null
    );
    return { id };
};

const updateCommentService = async (id, userId, content) => {
    await updateComment(id, userId, content);
    return { message: "Comment updated" };
};

const deleteCommentService = async (id, userId) => deleteComment(id, userId);
const getProductCommentsService = async (productId) => getProductComments(productId);

module.exports = {
    createCommentService,
    updateCommentService,
    deleteCommentService,
    getProductCommentsService
};
