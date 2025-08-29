import request from "supertest";
import server from "../../server";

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
        const sortedIdsDESC = [...ids].sort((a, b) => b - a);

        expect(ids).toEqual(sortedIdsASC);
        expect(ids).not.toEqual(sortedIdsDESC);
    });
});

describe("GET /api/contacts/:id", () => {
    it("should return the found element", async () => {
        const res = await request(server).get("/api/contacts/2");

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("data");
        expect(res.body.data.id).toBe(2);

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
