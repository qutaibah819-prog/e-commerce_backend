const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const addFavorite = async (userId, productId) => executeOracle(
    `BEGIN pkg_favorites.add_favorite(:p_user_id, :p_product_id); END;`,
    {
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_product_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: productId }
    }
);

const removeFavorite = async (userId, productId) => executeOracle(
    `BEGIN pkg_favorites.remove_favorite(:p_user_id, :p_product_id); END;`,
    {
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_product_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: productId }
    }
);

const getUserFavorites = async (userId) => executeOracle(
    `BEGIN pkg_favorites.get_user_favorites(:p_user_id, :p_cursor); END;`,
    {
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_cursor: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_cursor"
);

module.exports = {
    addFavorite,
    removeFavorite,
    getUserFavorites
};
