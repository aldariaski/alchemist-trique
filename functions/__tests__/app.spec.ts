import app from "@server/app"
import request from "supertest"
import httpStatus from "http-status"

describe("GET /", () => {
    it("responds with code 200", async () => {
        await request(app)
            .get("/")
            .expect(httpStatus.OK);
    });
});

describe("GET /test", () => {
    it("responds with code 401", async () => {
        await request(app)
            .get("/test")
            .expect(httpStatus.UNAUTHORIZED);
    });
})

describe("GET /v1/authentication/notfound", () => {
    it("responds with code 404", async () => {
        await request(app)
            .get("/v1/authentication/notfound")
            .expect(httpStatus.NOT_FOUND);
    });
})
