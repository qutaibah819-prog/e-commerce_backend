const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const createComment = async (userId, productId, content, parentId) => {
    const result = await executeOracle(
        `BEGIN pkg_comments.create_comment(
            :p_user_id, :p_product_id, :p_content, :p_parent_id, :p_id
        ); END;`,
        {
            p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
            p_product_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: productId },
            p_content: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: content },
            p_parent_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: parentId },
            p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_OUT }
        }
    );
    return result.p_id;
};

const updateComment = async (id, userId, content) => executeOracle(
    `BEGIN pkg_comments.update_comment(:p_id, :p_user_id, :p_content); END;`,
    {
        p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: id },
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_content: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: content }
    }
);

const deleteComment = async (id, userId) => executeOracle(
    `BEGIN pkg_comments.delete_comment(:p_id, :p_user_id); END;`,
    {
        p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: id },
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId }
    }
);

const getProductComments = async (productId) => executeOracle(
    `BEGIN pkg_comments.get_product_comments(:p_product_id, :p_cursor); END;`,
    {
        p_product_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: productId },
        p_cursor: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_cursor"
);

module.exports = {
    createComment,
    updateComment,
    deleteComment,
    getProductComments
};
