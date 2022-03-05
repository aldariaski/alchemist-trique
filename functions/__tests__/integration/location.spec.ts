import app from "@server/app";
import httpStatus from "http-status";
import request from "supertest"

describe("GET /v1/location/province", () => {
    it("responds with code 200", async () => {
        await request(app)
            .get("/v1/location/province")
            .expect(httpStatus.OK);
    });
});

describe("GET /v1/location/province/:pathId", () => {
    it("responds with code 404", async () => {
        await request(app)
            .get("/v1/location/province/999999")
            .expect(httpStatus.NOT_FOUND);
    });

    it("responds with code 200", async () => {
        await request(app)
            .get("/v1/location/province/11")
            .expect(httpStatus.OK);
    });
});