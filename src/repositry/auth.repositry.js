const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const loginUserRepositry = async (email) => {
    const users = await executeOracle(
        `BEGIN auth_pkg.login_user(:p_email,:p_user); END;`,
        {
            p_email: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: email },
            p_user: { type: OracleDB.CURSOR, dir: OracleDB.BIND_OUT }
        },
        "p_user"
    );
    return users[0] || null;
};

const changePassword = async (userId, newPasswordHash) => {
    await executeOracle(
        `BEGIN auth_pkg.change_password(:p_user_id, :p_new_password_hash); END;`,
        {
            p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
            p_new_password_hash: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: newPasswordHash }
        }
    );
};

const getUserByEmail = async (email) => {
    const result = await executeOracle(
        `BEGIN auth_pkg.get_user_by_email(:p_email, :p_user_id, :p_username, :p_role); END;`,
        {
            p_email: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: email },
            p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_OUT },
            p_username: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT },
            p_role: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT }
        }
    );
    if (!result.p_user_id) {
        return null;
    }
    return {
        user_id: result.p_user_id,
        username: result.p_username,
        role: result.p_role
    };
};

module.exports = {
    loginUserRepositry,
    changePassword,
    getUserByEmail
};
