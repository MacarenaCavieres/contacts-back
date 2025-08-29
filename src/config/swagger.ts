import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: "3.1.1",
        tags: [
            {
                name: "Contacts",
                description: "API operations related to products",
            },
        ],
        info: {
            title: "REST API contacts",
            version: "1.0.0",
            description: "API Docs form Contacts",
        },
    },
    apis: ["./src/router.ts"],
};

const swaggerSPEC = swaggerJSDoc(options);

const swaggerUIOptions: SwaggerUiOptions = {
    customSiteTitle: "Documentación REST API Contacts",
};

export default swaggerSPEC;
export { swaggerUIOptions };
