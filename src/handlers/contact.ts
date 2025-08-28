import { Request, Response } from "express";
import Contact from "../models/Contact.model";
export const getContacts = async (req: Request, res: Response) => {
    try {
        const contacts = await Contact.findAll({
            order: [["id", "DESC"]],
        });
        res.json({ data: contacts });
    } catch (error) {
        console.log(error);
    }
};

export const getByID = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findByPk(id);
        if (!contact) {
            return res.status(404).json({ error: "Contacto no encontrado" });
        }

        return res.json({ data: contact });
    } catch (error) {
        console.log(error);
    }
};

export const createContact = async (req: Request, res: Response) => {
    try {
        const contact = await Contact.create(req.body);
        res.status(201).json({ data: contact });
    } catch (error) {
        console.log(error);
    }
};
