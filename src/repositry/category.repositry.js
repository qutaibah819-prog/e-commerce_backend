const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const createCategory = async (name, parentId) => {
    const result = await executeOracle(
        `BEGIN pkg_categories.create_category(:p_name, :p_parent_id, :p_id); END;`,
        {
            p_name: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: name },
            p_parent_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: parentId },
            p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_OUT }
        }
    );
    return result.p_id;
};

const updateCategory = async (id, name, parentId) => executeOracle(
    `BEGIN pkg_categories.update_category(:p_id, :p_name, :p_parent_id); END;`,
    {
        p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: id },
        p_name: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: name },
        p_parent_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: parentId }
    }
);

const deleteCategory = async (id) => executeOracle(
    `BEGIN pkg_categories.delete_category(:p_id); END;`,
    {
        p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: id }
    }
);

const getAllCategories = async () => executeOracle(
    `BEGIN pkg_categories.get_all_categories(:p_cursor); END;`,
    {
        p_cursor: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
    },
    "p_cursor"
);

module.exports = {
    createCategory,
    updateCategory,
    deleteCategory,
    getAllCategories
};
