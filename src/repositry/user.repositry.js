const OracleDB = require("oracledb");
const executeOracle = require("../utils/oracle.util");

const createUser = async (user) => {
    const result = await executeOracle(
        `BEGIN user_pkg.create_user(:p_username, :p_email, :p_password_hash, :p_phone, :p_role,:p_id); END;`,
        {
            p_username: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.username },
            p_email: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.email },
            p_password_hash: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.password },
            p_phone: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.phone },
            p_role: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.role },
            p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_OUT }
        }
    );
    return result.p_id;
};



const createAdmin = async (user) => {
    const result = await executeOracle(
        `BEGIN USER_PKG.create_admin(
      p_username      => :p_username,
      p_email         => :p_email,
      p_password_hash => :p_password_hash,
      p_phone         => :p_phone,
      p_role          => :p_role,
      p_passKey       => :p_passKey,
      p_id            => :p_id
    ); END;`,
        {
            p_username: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.username },
            p_email: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.email },
            p_password_hash: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.password },
            p_phone: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.phone },
            p_role: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.role },
            p_passKey: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.passKey },
            p_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_OUT }
        }
    );
    return result.p_id;
};


const updateUser = async (userId, user) => {
    await executeOracle(
        `BEGIN user_pkg.update_user(:p_user_id, :p_username, :p_phone); END;`,
        {
            p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
            p_username: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.username },
            p_phone: { type: OracleDB.STRING, dir: OracleDB.BIND_IN, val: user.phone }
        }
    );
};

const getUserById = async (userId) => {
    const result = await executeOracle(
        `BEGIN user_pkg.get_user_by_id(:p_user_id, :p_username, :p_email, :p_role, :p_phone, :p_created_at); END;`,
        {
            p_user_id: { type: OracleDB.NUMBER, dir: OracleDB.BIND_IN, val: userId },
            p_username: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT },
            p_email: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT },
            p_role: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT },
            p_phone: { type: OracleDB.STRING, dir: OracleDB.BIND_OUT },
            p_created_at: { type: OracleDB.DATE, dir: OracleDB.BIND_OUT }
        }
    );
    if (!result.p_email) {
        return null;
    }
    return {
        username: result.p_username,
        email: result.p_email,
        role: result.p_role,
        phone: result.p_phone,
        created_at: result.p_created_at
    };
};


module.exports = {
    createUser,
    updateUser,
    getUserById,
    createAdmin
};
