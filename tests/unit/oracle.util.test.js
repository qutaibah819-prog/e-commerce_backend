jest.mock("oracledb", () => ({
    OUT_FORMAT_OBJECT: 3,
    getConnection: jest.fn()
}));

const OracleDB = require("oracledb");
const executeOracle = require("../../src/utils/oracle.util");

describe("executeOracle", () => {
    it("returns scalar output binds", async () => {
        const connection = {
            execute: jest.fn().mockResolvedValue({
                outBinds: { p_id: 12 }
            }),
            close: jest.fn()
        };
        OracleDB.getConnection.mockResolvedValue(connection);

        await expect(executeOracle("BEGIN test(:p_id); END;", {
            p_id: { dir: "OUT" }
        })).resolves.toEqual({ p_id: 12 });
        expect(connection.close).toHaveBeenCalledTimes(1);
    });

    it("returns rows and closes a cursor", async () => {
        const cursor = {
            getRows: jest.fn().mockResolvedValue([{ ID: 1 }]),
            close: jest.fn()
        };
        const connection = {
            execute: jest.fn().mockResolvedValue({
                outBinds: { p_cursor: cursor }
            }),
            close: jest.fn()
        };
        OracleDB.getConnection.mockResolvedValue(connection);

        await expect(executeOracle("BEGIN test(:p_cursor); END;", {
            p_cursor: { dir: "OUT" }
        }, "p_cursor")).resolves.toEqual([{ ID: 1 }]);
        expect(cursor.close).toHaveBeenCalledTimes(1);
        expect(connection.close).toHaveBeenCalledTimes(1);
    });

    it("closes the connection when execution fails", async () => {
        const connection = {
            execute: jest.fn().mockRejectedValue(new Error("Database unavailable")),
            close: jest.fn()
        };
        OracleDB.getConnection.mockResolvedValue(connection);

        await expect(executeOracle("invalid", {}))
            .rejects.toThrow("Database unavailable");
        expect(connection.close).toHaveBeenCalledTimes(1);
    });
});
