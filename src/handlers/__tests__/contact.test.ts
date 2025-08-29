import request from "supertest";
import server from "../../server";

describe("POST api/contacts", () => {
    it("should create the contact", async () => {
        const data = {
            name: "Juan Manuel Henriquez",
            phone: "+5691256212",
            email: "juan@mail.com",
            label: "known",
        };
        const res = await request(server).post("/api/contacts").send(data);
        expect(res.status).toBe(201);
        expect(res.headers["content-type"]).toMatch(/json/);
        expect(res.body).toHaveProperty("data");
        expect(res.body.data.name).toEqual(data.name);

        expect(res.status).not.toBe(400);
        expect(res.body).not.toHaveProperty("errors");
    });

    it("should display errors msg when creating an invalid contact", async () => {
        const res = await request(server).post("/api/contacts").send();

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty("errors");
        expect(res.body.errors).toHaveLength(8);

        expect(res.status).not.toBe(201);
        expect(res.body).not.toHaveProperty("data");
    });

    it("should display validation errors when invalid characters are entered", async () => {
        const data = {
            name: "Juan <> Manuel Henriquez",
            phone: "+569125<>",
            email: "juan@mail.com<>",
            label: "<>",
        };
        const res = await request(server).post("/api/contacts").send(data);

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty("errors");
        expect(res.body.errors).toHaveLength(4);

        expect(res.status).not.toBe(201);
        expect(res.body).not.toHaveProperty("data");
    });
});

describe("GET api/contacts", () => {
    it("should return list of contacts", async () => {
        const res = await request(server).get("/api/contacts");

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("data");
        expect(res.headers["content-type"]).toMatch(/json/);

        expect(res.status).not.toBe(400);
        expect(res.body).not.toHaveProperty("errors");
    });

    it("should return the list of contacts with ID in order ASC", async () => {
        const res = await request(server).get("/api/contacts");
        const ids = res.body.data.map((item: any) => item.id);
        const sortedIdsASC = [...ids].sort((a, b) => a - b);

        expect(ids).toEqual(sortedIdsASC);
    });
});

describe("GET /api/contacts/:id", () => {
    it("should return the found element", async () => {
        const res = await request(server).get("/api/contacts/1");

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("data");
        expect(res.body.data.id).toBe(1);

        expect(res.status).not.toBe(404);
        expect(res.body).not.toHaveProperty("error");
    });

    it("should return and error msg when the contact is not found", async () => {
        const id = 1000;
        const res = await request(server).get(`/api/contacts/${id}`);

        expect(res.status).toBe(404);
        expect(res.body).toHaveProperty("error");
        expect(res.body.error).toBe("Contacto no encontrado");

        expect(res.status).not.toBe(200);
        expect(res.body).not.toHaveProperty("data");
    });

    it("should validate the ID", async () => {
        const res = await request(server).get("/api/contacts/hello");

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty("errors");
        expect(res.body.errors).toHaveLength(1);
        expect(res.body.errors[0].msg).toBe("ID no válido");

        expect(res.status).not.toBe(200);
        expect(res.body).not.toHaveProperty("data");
    });
});

describe("PUT /api/contacts/:id", () => {
    it("should validate ID", async () => {
        const data = {
            name: "Juan Manuel Henriquez",
            phone: "+5691256212",
            email: "juan@mail.com",
            label: "known",
        };
        const res = await request(server).put("/api/contacts/hello").send(data);

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty("errors");
        expect(res.body.errors).toHaveLength(1);
        expect(res.body.errors[0].msg).toBe("ID no válido");

        expect(res.status).not.toBe(200);
        expect(res.body).not.toHaveProperty("data");
    });

    it("should returns array of errors", async () => {
        const data = {
            name: "Juan <> Manuel Henriquez",
            phone: "+569125<>",
            email: "juan@mail.com<>",
            label: "<>",
        };
        const res = await request(server).put("/api/contacts/1").send(data);

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty("errors");
        expect(res.body.errors).toHaveLength(4);

        expect(res.status).not.toBe(200);
        expect(res.body).not.toHaveProperty("data");
    });

    it("should returns status code 404 when the contact is not found", async () => {
        const data = {
            name: "Juan Manuel Henriquez",
            phone: "+5691256212",
            email: "juan@mail.com",
            label: "known",
        };
        const id = 2000;
        const res = await request(server).put(`/api/contacts/${id}`).send(data);

        expect(res.status).toBe(404);
        expect(res.body).toHaveProperty("error");
        expect(res.body.error).toBe("Contacto no encontrado");

        expect(res.status).not.toBe(400);
        expect(res.body).not.toHaveProperty("data");
    });

    it("should update the contact", async () => {
        const data = {
            name: "Andres Henriquez",
            phone: "+5691256212",
            email: "andy@mail.com",
            label: "known",
        };
        const res = await request(server).put("/api/contacts/1").send(data);

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("data");
        expect(res.body.data.id).toEqual(1);

        expect(res.status).not.toBe(400);
        expect(res.status).not.toBe(404);
        expect(res.body).not.toHaveProperty("errors");
        expect(res.body).not.toHaveProperty("error");
    });
});

describe("DELETE /api/contacts/:id", () => {
    it("should validate the ID", async () => {
        const res = await request(server).delete("/api/contacts/hello");

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty("errors");
        expect(res.body.errors).toHaveLength(1);
        expect(res.body.errors[0].msg).toBe("ID no válido");

        expect(res.status).not.toBe(200);
        expect(res.body).not.toHaveProperty("data");
    });

    it("should returns status code 404 when the contact is not found", async () => {
        const id = 2000;
        const res = await request(server).delete(`/api/contacts/${id}`);

        expect(res.status).toBe(404);
        expect(res.body).toHaveProperty("error");
        expect(res.body.error).toBe("Contacto no encontrado");

        expect(res.status).not.toBe(400);
        expect(res.body).not.toHaveProperty("data");
    });

    it("should delete the contact", async () => {
        const res = await request(server).delete("/api/contacts/1");

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("msg");
        expect(res.body.msg).toBe("Contacto eliminado");

        expect(res.status).not.toBe(400);
        expect(res.status).not.toBe(404);
        expect(res.body).not.toHaveProperty("error");
        expect(res.body).not.toHaveProperty("errors");
    });
});
