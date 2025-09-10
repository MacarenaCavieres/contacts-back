import { Request, Response } from "express";
import Contact from "../models/Contact.model";
export const getContacts = async (req: Request, res: Response) => {
    try {
        const contacts = await Contact.findAll({
            order: [["id", "ASC"]],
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
        const newContact = {
            ...req.body,
            favorite: false,
        };
        const contact = await Contact.create(newContact);
        res.status(201).json({ data: contact });
    } catch (error) {
        console.log(error);
    }
};

export const updateOne = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findByPk(id);
        if (!contact) {
            return res.status(404).json({ error: "Contacto no encontrado" });
        }

        await contact.update(req.body);
        await contact.save();

        res.json({ data: contact });
    } catch (error) {
        console.log(error);
    }
};

export const patchFavorite = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findByPk(id);
        if (!contact) {
            return res.status(404).json({ error: "Contacto no encontrado" });
        }

        contact.favorite = !contact.dataValues.favorite;
        await contact.save();

        res.json({ data: contact });
    } catch (error) {
        console.log(error);
    }
};

export const deleteOne = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findByPk(id);
        if (!contact) {
            return res.status(404).json({ error: "Contacto no encontrado" });
        }

        await contact.destroy();

        res.json({ msg: "Contacto eliminado" });
    } catch (error) {
        console.log(error);
    }
};
