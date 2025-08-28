import express from "express";
import router from "./router";
import colors from "colors";
import db from "./config/db";
export async function connectDB() {
    try {
        await db.authenticate();
        db.sync();
        console.log("conexion exitosa a db");
    } catch (error) {
        console.log(error);
        console.log(colors.bgRed.bold.white("Hubo un error al conectar al db"));
    }
}

connectDB();

const server = express();

server.use(express.json());
server.use("/api/contacts", router);

export default server;
