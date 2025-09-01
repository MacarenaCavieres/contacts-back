import express from "express";
import router from "./router";
import colors from "colors";
import db from "./config/db";
import cors, { CorsOptions } from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSPEC, { swaggerUIOptions } from "./config/swagger";
import morgan from "morgan";

export async function connectDB() {
    try {
        await db.authenticate();
        db.sync({ alter: true });
        console.log("conexion exitosa a db");
    } catch (error) {
        console.log(error);
        console.log(colors.bgRed.bold.white("Hubo un error al conectar al db"));
    }
}

connectDB();

const server = express();

// const corsOptions: CorsOptions = {
//     origin: function (origin, callback) {
//         if (origin === process.env.FRONTEND_URL) {
//             callback(null, true);
//         } else {
//             callback(new Error("Error de CORS"), false);
//         }
//     },
// };
// server.use(cors(corsOptions));

server.use(express.json());
server.use(morgan("dev"));
server.use("/api/contacts", router);

server.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSPEC, swaggerUIOptions));

export default server;
