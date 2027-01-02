const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const createOrder = async (userId, shippingAddress, paymentMethod, items) => {
    const result = await executeOracle(
        `BEGIN pkg_orders.create_order(
                :p_user_id, :p_shipping_address, :p_payment_method, :p_items,
                :p_order_id, :p_total_amount, :p_status
            ); END;`,
        async (connection) => {
            const ItemObject = await connection.getDbObjectClass("T_ORDER_ITEM_OBJ");
            const ItemTable = await connection.getDbObjectClass("T_ORDER_ITEM_TAB");
            const itemTable = new ItemTable(items.map((item) => new ItemObject({
                PRODUCT_ID: item.product_id,
                QUANTITY: item.quantity
            })));

            return {
                p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
                p_shipping_address: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: shippingAddress },
                p_payment_method: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: paymentMethod },
                p_items: { type: ItemTable, dir: OracleDB.BIND_IN, val: itemTable },
                p_order_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_OUT },
                p_total_amount: { type: OracleDB.NUMBER, dir: OracleDB.BIND_OUT },
                p_status: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT, maxSize: 4000 }
            };
        }
    );

    return {
        order_id: result.p_order_id,
        total_amount: result.p_total_amount,
        status: result.p_status
    };
};

const getUserOrders = async (userId, offset, limit) => executeOracle(
    `BEGIN pkg_orders.get_user_orders(:p_user_id, :p_offset, :p_limit, :p_orders); END;`,
    {
        p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
        p_offset: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: offset },
        p_limit: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: limit },
        p_orders: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_orders"
);

const updateOrderInfo = async (orderId, shippingAddress, paymentMethod) => {
    const result = await executeOracle(
        `BEGIN pkg_orders.update_order_info(
            :p_order_id, :p_shipping_address, :p_payment_method, :p_status
        ); END;`,
        {
            p_order_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: orderId },
            p_shipping_address: {
                type: OracleDB.STRING,
                dir: OracleDB.BIND_IN,
                val: shippingAddress
            },
            p_payment_method: {
                type: OracleDB.STRING,
                dir: OracleDB.BIND_IN,
                val: paymentMethod
            },
            p_status: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT, maxSize: 4000 }
        }
    );
    return { status: result.p_status };
};

const removeOrderItem = async (orderId, orderItemId) => {
    const result = await executeOracle(
        `BEGIN pkg_orders.remove_order_item(:p_order_id, :p_order_item_id, :p_status); END;`,
        {
            p_order_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: orderId },
            p_order_item_id: {
                type: OracleDB.NUMBER,
                dir: OracleDB.BIND_IN,
                val: orderItemId
            },
            p_status: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT, maxSize: 4000 }
        }
    );
    return { status: result.p_status };
};

const deleteOrder = async (orderId) => {
    const result = await executeOracle(
        `BEGIN pkg_orders.delete_order(:p_order_id, :p_status); END;`,
        {
            p_order_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: orderId },
            p_status: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT, maxSize: 4000 }
        }
    );
    return { status: result.p_status };
};

const getOrderDetails = async (orderId) => {
    const result = await executeOracle(
        `BEGIN pkg_orders.get_order_details(
                :p_order_id, :p_order_cursor, :p_items_cursor
            ); END;`,
        {
            p_order_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: orderId },
            p_order_cursor: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT },
            p_items_cursor: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
        },
        ["p_order_cursor", "p_items_cursor"]
    );
    return {
        order: result.p_order_cursor,
        items: result.p_items_cursor
    };
};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderDetails,
    updateOrderInfo,
    removeOrderItem,
    deleteOrder
};
