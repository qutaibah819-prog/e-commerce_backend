const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const setRating = async (userId, productId, value) => executeOracle(
    `BEGIN pkg_ratings.set_rating(:p_user_id, :p_product_id, :p_value); END;`,
    {
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_product_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: productId },
        p_value: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: value }
    }
);

module.exports = { setRating };
