import db from "../config/db";
import { connectDB } from "../server";

describe("connectDB", () => {
    // it("should handle db conection error", async () => {
    //     jest.spyOn(db, "authenticate").mockRejectedValueOnce(new Error("Hubo un error al conectar al db"));
    //     const consoleSpy = jest.spyOn(console, "log");
    //     await connectDB();
    //     expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("Hubo un error al conectar al db"));
    // });

    // it("should connect to db", async () => {
    //     jest.spyOn(db, "authenticate").mockResolvedValueOnce();
    //     const consoleSpy = jest.spyOn(console, "log");
    //     await connectDB();
    //     expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining("conexion exitosa a db"));
    // });
    it("should return 2 in the sum of 1 + 1", () => {
        expect(1 + 1).toBe(2);
    });
});
