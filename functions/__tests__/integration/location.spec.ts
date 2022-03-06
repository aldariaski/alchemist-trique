import app from "@server/app";
import httpStatus from "http-status";
import request from "supertest"

import * as admin from "firebase-admin";
jest.mock("firebase-admin")

const mockValidateFirebaseIdToken = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, 'auth', {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    verifyIdToken: jest.fn(() => {
                        return {
                            uid: "test",
                            email: "mantap"
                        }
                    }),
                    getUser: jest.fn(() => {
                        return {
                            displayName: "mocked"
                        }
                    })
                }
            })
        }),
        configurable: true
    });
};

mockValidateFirebaseIdToken(admin);
admin.initializeApp();

describe("GET /v1/location/province", () => {
    it("responds with code 200", async () => {
        await request(app)
            .get("/v1/location/province")
            .set({Authorization: "Bearer dummyToken"})
            .expect(httpStatus.OK);
    });
});

describe("GET /v1/location/province/:pathId", () => {
    it("responds with code 404", async () => {
        await request(app)
            .get("/v1/location/province/999999")
            .set({Authorization: "Bearer dummyToken"})
            .expect(httpStatus.NOT_FOUND);
    });

    it("responds with code 200", async () => {
        await request(app)
            .get("/v1/location/province/11")
            .set({Authorization: "Bearer dummyToken"})
            .expect(httpStatus.OK);
    });
});