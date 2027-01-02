const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const addProduct = async (product) => {
    const result = await executeOracle(
        `BEGIN product.add_product(
            :p_category_id, :p_name, :p_description, :p_price, :p_stock,
            :p_image_url, :p_avg_rating, :p_ratings_count, :p_message_return
        ); END;`,
        {
            p_category_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.category_id },
            p_name: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: product.name },
            p_description: { type: OracleDB.CLOB, dir: OracleDB.BIND_IN, val: product.description ?? null },
            p_price: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.price },
            p_stock: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.stock },
            p_image_url: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: product.image_url ?? null },
            p_avg_rating: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.avg_rating ?? 0 },
            p_ratings_count: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.ratings_count ?? 0 },
            p_message_return: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT, maxSize: 4000 }
        }
    );
    return result.p_message_return;
};

const getAllProducts = async (userId, offset, limit) => executeOracle(
    `BEGIN product.get_all_products(:p_user_id, :p_offset, :p_limit, :p_products); END;`,
    {
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_offset: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: offset },
        p_limit: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: limit },
        p_products: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_products"
);

const getProductById = async (id, userId) => executeOracle(
    `BEGIN product.get_product_by_id(:v_id, :p_user_id, :p_product); END;`,
    {
        v_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: id },
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_product: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_product"
);

const updateProduct = async (id, product) => {
    const result = await executeOracle(
        `BEGIN product.update_product(
            :p_id, :p_category_id, :p_name, :p_description, :p_price,
            :p_stock, :p_image_url, :p_message_return
        ); END;`,
        {
            p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: id },
            p_category_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.category_id ?? null },
            p_name: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: product.name ?? null },
            p_description: { type: OracleDB.CLOB, dir: OracleDB.BIND_IN, val: product.description ?? null },
            p_price: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.price ?? null },
            p_stock: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: product.stock ?? null },
            p_image_url: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: product.image_url ?? null },
            p_message_return: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT, maxSize: 4000 }
        }
    );
    return result.p_message_return;
};

const deleteProduct = async (id) => {
    const result = await executeOracle(
        `BEGIN product.delete_product(:p_id, :p_message_return); END;`,
        {
            p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: id },
            p_message_return: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT, maxSize: 4000 }
        }
    );
    return result.p_message_return;
};

const searchProducts = async (key, userId, offset, limit) => executeOracle(
    `BEGIN product.search_product(:p_key, :p_user_id, :p_offset, :p_limit, :p_result); END;`,
    {
        p_key: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: key },
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_offset: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: offset },
        p_limit: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: limit },
        p_result: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_result"
);

module.exports = {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts
};
