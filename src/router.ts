import { Router } from "express";
import { createContact, getByID, getContacts } from "./handlers/contact";
import { body, param } from "express-validator";
import { handleInputErrors } from "./middleware";

const router = Router();

router.get("/", getContacts);

router.get("/:id", param("id").isInt().withMessage("ID no válido"), getByID);

router.post(
    "/",
    body("name")
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .matches(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/)
        .withMessage("El campo debe tener un nombre válido"),
    body("phone")
        .notEmpty()
        .withMessage("El teléfono es obligatorio")
        .matches(/^(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2,4}\)?[\s-]?)?\d(?:[\s-]?\d){6,14}$/)
        .withMessage("El campo debe tener un teléfono válido"),
    body("email")
        .notEmpty()
        .withMessage("El correo es obligatorio")
        .matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)
        .withMessage("El campo debe tener un email válido"),
    body("label").notEmpty().withMessage("La etiqueta es obligatoria"),
    handleInputErrors,
    createContact
);

export default router;
