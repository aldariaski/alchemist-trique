import httpStatus from "http-status"
import app from "@server/app"
import request from "supertest"
import * as admin from "firebase-admin";

describe("POST /v1/antrian/createAntrian", () => {
    admin.initializeApp()
    it("responds with code 401", async () => {
        await request(app)
            .post("/v1/antrian/createAntrian")
            .expect(httpStatus.UNAUTHORIZED);
    });
    
})