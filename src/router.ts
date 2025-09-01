import { Router } from "express";
import { createContact, deleteOne, getByID, getContacts, patchFavorite, updateOne } from "./handlers/contact";
import { body, param } from "express-validator";
import { handleInputErrors } from "./middleware";

const router = Router();

/**
 * @swagger
 * components:
 *  schemas:
 *      Contact:
 *          type: object
 *          properties:
 *              id:
 *                  type: integer
 *                  description: Contact ID\
 *                  example: 1
 *              name:
 *                  type: string
 *                  description: Contact name
 *                  example: Juan Perez
 *              phone:
 *                  type: string
 *                  description: Contact Phone
 *                  example: +5691234567
 *              email:
 *                  type: string
 *                  description: Contact email
 *                  example: "juan@mail.com"
 *              label:
 *                  type: string
 *                  description: Contact related
 *                  example: family
 */

/**
 * @swagger
 * /api/contacts:
 *  get:
 *      summary: Get a list of contacts
 *      tags:
 *          - Contacts
 *      description: Return the list of contacts
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: array
 *                          items:
 *                              $ref: '#/components/schemas/Contact'
 */

router.get("/", getContacts);

/**
 * @swagger
 * /api/contacts/{id}:
 *  get:
 *      summary: get one contact by ID
 *      tags:
 *          - Contacts
 *      description: Return the contact according to the ID
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the contact to retrieve
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Contact'
 *          404:
 *              description: Not found
 *          400:
 *              description: Bad Request - Invalid ID
 */

router.get("/:id", param("id").isInt().withMessage("ID no válido"), handleInputErrors, getByID);

/**
 * @swagger
 * /api/contacts:
 *  post:
 *      summary: Creates a contact
 *      tags:
 *          - Contacts
 *      description: Return a new record in the database
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Juan Perez"
 *                          phone:
 *                              type: string
 *                              example: "+5691234567"
 *                          email:
 *                              type: string
 *                              example: "juan@mail.com"
 *                          label:
 *                              type: string
 *                              example: "family"
 *      responses:
 *          201:
 *              description: Contact created successfully
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Contact'
 *          400:
 *              description: Bad Request - Invalid ID
 */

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
    body("label")
        .notEmpty()
        .withMessage("La etiqueta es obligatoria")
        .matches(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/)
        .withMessage("El campo debe tener una etiqueta válida"),
    body("favorite")
        .notEmpty()
        .withMessage("La etiqueta es obligatoria")
        .isBoolean()
        .withMessage("El tipo de valor que soporta el campo es boolean"),
    handleInputErrors,
    createContact
);

/**
 * @swagger
 * /api/contacts/{id}:
 *  put:
 *      summary: Updates a product with user input
 *      tags:
 *          - Contacts
 *      description: Return the update product
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to update
 *          required: true
 *          schema:
 *              type: integer
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Juan Perez"
 *                          phone:
 *                              type: string
 *                              example: "+5691234567"
 *                          email:
 *                              type: string
 *                              example: "juan@mail.com"
 *                          label:
 *                              type: string
 *                              example: "family"
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Contact'
 *          404:
 *              description: Not found
 *          400:
 *              description: Bad Request - Invalid ID
 */

router.put(
    "/:id",
    param("id").isInt().withMessage("ID no válido"),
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
    body("label")
        .notEmpty()
        .withMessage("La etiqueta es obligatoria")
        .matches(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/)
        .withMessage("El campo debe tener una etiqueta válida"),
    body("favorite")
        .notEmpty()
        .withMessage("La etiqueta es obligatoria")
        .isBoolean()
        .withMessage("El tipo de valor que soporta el campo es boolean"),
    handleInputErrors,
    updateOne
);

/**
 * @swagger
 * /api/contacts/{id}:
 *  patch:
 *      summary: updates contact label
 *      tags:
 *          - Contacts
 *      description: returns the contact updated
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the contact to update
 *          required: true
 *          schema:
 *              type: integer
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          label:
 *                              type: string
 *                              example: "family"
 *      responses:
 *          200:
 *              description: Contact updated successfully
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Contact'
 *          400:
 *              description: Bad Request - invalid ID
 *          404:
 *              description: Not found
 */

router.patch(
    "/:id",
    param("id").isInt().withMessage("ID no válido"),
    body("favorite").notEmpty().withMessage("El campo favorito no puede estar vacío"),
    handleInputErrors,
    patchFavorite
);

/**
 * @swagger
 * /api/contacts/{id}:
 *  delete:
 *      summary: deletes a contact
 *      tags:
 *          - Contacts
 *      description: Returns a confirmation message
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the contact to delete
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Contact deleted successfully
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: string
 *                          value: 'Contacto eliminado'
 *          400:
 *              description: Bad Request - invalid ID
 *          404:
 *              description: Not found
 */

router.delete("/:id", param("id").isInt().withMessage("ID no válido"), handleInputErrors, deleteOne);

export default router;
