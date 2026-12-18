const OracleDB = require("oracledb");
const config = require("../../src/config/config");

const dbTestsEnabled = process.env.RUN_DB_TESTS === "1";
const dbDescribe = dbTestsEnabled ? describe : describe.skip;

dbDescribe("Oracle database tests", () => {
    beforeAll(async () => {
        await OracleDB.createPool({
            user: config.oracle.user,
            password: config.oracle.password,
            connectString: process.env.ORACLE_CONNECT_STRING || "localhost:1521/XEPDB1"
        });
    });

    afterAll(async () => {
        await OracleDB.getPool().close(10);
    });

    it("opens a connection and executes a simple query", async () => {
        const connection = await OracleDB.getConnection();

        try {
            const result = await connection.execute(
                "SELECT 1 AS VALUE FROM DUAL",
                {},
                { outFormat: OracleDB.OUT_FORMAT_OBJECT }
            );
            expect(result.rows[0].VALUE).toBe(1);
        } finally {
            await connection.close();
        }
    });

    it("has the required store packages", async () => {
        const connection = await OracleDB.getConnection();

        try {
            const result = await connection.execute(
                `SELECT OBJECT_NAME
                 FROM USER_OBJECTS
                 WHERE OBJECT_TYPE = 'PACKAGE'
                   AND OBJECT_NAME IN ('PKG_ORDERS', 'PKG_CATEGORIES', 'PKG_FAVORITES', 'PKG_COMMENTS')`,
                {},
                { outFormat: OracleDB.OUT_FORMAT_OBJECT }
            );

            expect(result.rows.map((row) => row.OBJECT_NAME).sort())
                .toEqual(["PKG_CATEGORIES", "PKG_COMMENTS", "PKG_FAVORITES", "PKG_ORDERS"]);
        } finally {
            await connection.close();
        }
    });
});
