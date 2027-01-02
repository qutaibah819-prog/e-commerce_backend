const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const getProductDetails = async (productId, userId) => executeOracle(
    `BEGIN dto.get_product_details(:productid, :p_user_id, :p_details); END;`,
    {
        productid: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: productId },
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_details: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_details"
);

const filterProducts = async (rating, price, category, userId, offset, limit) => executeOracle(
    `BEGIN dto.filter_product(
        :v_rating, :v_price, :v_category, :p_user_id, :p_offset, :p_limit, :v_products
    ); END;`,
    {
        v_rating: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: rating },
        v_price: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: price },
        v_category: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: category },
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_offset: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: offset },
        p_limit: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: limit },
        v_products: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "v_products"
);

const getOverview = async () => executeOracle(
    `BEGIN dto.overview(:p_stats); END;`,
    {
        p_stats: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_stats"
);

const getRelatedProducts = async (productId, userId, limit) => executeOracle(
    `BEGIN dto.get_related_products(:p_product_id, :p_user_id, :p_limit, :p_related); END;`,
    {
        p_product_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: productId },
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_limit: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: limit },
        p_related: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_related"
);

const searchSuggestions = async (key) => {
    const rows = await executeOracle(
        `BEGIN dto.search_suggestions(:p_key, :p_suggestions); END;`,
        {
            p_key: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: key },
            p_suggestions: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
        },
        "p_suggestions"
    );
    return rows.map((row) => ({
        id: row.ID ?? row.id,
        name: row.NAME ?? row.name
    }));
};

module.exports = {
    getProductDetails,
    filterProducts,
    getOverview,
    getRelatedProducts,
    searchSuggestions
};
