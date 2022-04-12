import app from "@server/app"
import request from "supertest"
import httpStatus from "http-status"
import * as admin from "firebase-admin";

jest.mock("firebase-admin")


const setupMockFirestoreSuccess = admin => {
    const firestore = jest.fn();
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => firestore.mockImplementationOnce(() => {
            return {
                collection: jest.fn().mockImplementationOnce(() => {
                    return {
                        get: jest.fn(() => {
                            return {
                                catch: jest.fn()
                            }
                        })
                    }
                })
            }
        })),
        configurable: true
    });
};

describe("GET /v1/users/detail/123asd failed", () => {

    beforeAll(() => {
        setupMockFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 404", async () => {

        const body = {
            email: "email",
            name: "name",
            password: "password",
            phoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "wow",
            cityCode: "cityCode"
        };

        await request(app)
            .get("/v1/users/detail/123asd")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});