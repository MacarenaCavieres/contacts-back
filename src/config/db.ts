import dotenv from "dotenv";
import Contact from "../models/Contact.model";
import { Sequelize } from "sequelize-typescript";
dotenv.config();

const db = new Sequelize(process.env.DATABASE_URL, {
    models: [__dirname + "../models/**/*"],
    logging: false,
});

db.addModels([Contact]);

export default db;
