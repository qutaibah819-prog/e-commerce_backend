const OracleDB = require("oracledb");

const executeOracle = async (statement, binds, cursorName) => {
    let connection;
    const cursors = [];
    try {
        connection = await OracleDB.getConnection();
        const resolvedBinds = typeof binds === "function"
            ? await binds(connection)
            : binds;
        const result = await connection.execute(
            statement,
            resolvedBinds,
            { outFormat: OracleDB.OUT_FORMAT_OBJECT }
        );

        if (!cursorName) {
            return result.outBinds || result;
        }

        if (Array.isArray(cursorName)) {
            const output = {};
            for (const name of cursorName) {
                const cursor = result.outBinds[name];
                cursors.push(cursor);
                output[name] = await cursor.getRows(0);
            }
            return output;
        }

        const cursor = result.outBinds[cursorName];
        cursors.push(cursor);
        return await cursor.getRows(0);
    } finally {
        try {
            for (const cursor of cursors) {
                if (cursor) {
                    await cursor.close();
                }
            }
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }
};

module.exports = executeOracle;
