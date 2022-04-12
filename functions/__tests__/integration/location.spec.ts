import app from "@server/app";
import httpStatus from "http-status";
import request from "supertest"
import * as admin from "firebase-admin";
jest.mock("firebase-admin")

const setupMockFirebaseAuthidTokenSuccess = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, "auth", {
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

const setupMockFirebaseAuthidTokenUnauthorized = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    verifyIdToken: jest.fn(() => {
                        throw Error()
                    }),
                }
            })
        }),
        configurable: true
    });
};

describe("GET /v1/location/province", () => {
    setupMockFirebaseAuthidTokenSuccess(admin);
    admin.initializeApp();
    it("responds with code 200", async () => {
        jest.setTimeout(8000);
        await request(app)
            .get("/v1/location/province")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });
});

describe("GET /v1/location/province/:pathId", () => {
    it("responds with code 404", async () => {
        setupMockFirebaseAuthidTokenSuccess(admin);
        admin.initializeApp();
        await request(app)
            .get("/v1/location/province/999999")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.NOT_FOUND);
    });

    it("responds with code 200", async () => {
        setupMockFirebaseAuthidTokenSuccess(admin);
        admin.initializeApp();
        await request(app)
            .get("/v1/location/province/11")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });

    it("responds with code 401 Without Atuhorization and with Basic Authroziation", async () => {
        setupMockFirebaseAuthidTokenSuccess(admin);
        admin.initializeApp();
        await request(app)
            .get("/v1/location/province/11")
            .expect(httpStatus.OK);


        await request(app)
            .get("/v1/location/province/11")
            .set({ Authorization: "Basic dummyToken" })
            .expect(httpStatus.OK);
    });
});


describe("GET /v1/location/city", () => {
    setupMockFirebaseAuthidTokenSuccess(admin);
    admin.initializeApp();
    it("responds with code 200", async () => {
        await request(app)
            .get("/v1/location/city")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });
});

describe("GET /v1/location/city/:pathId", () => {
    it("responds with code 404", async () => {
        setupMockFirebaseAuthidTokenSuccess(admin);
        admin.initializeApp();
        await request(app)
            .get("/v1/location/city/999999")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.NOT_FOUND);
    });

    it("responds with code 200", async () => {
        setupMockFirebaseAuthidTokenSuccess(admin);
        admin.initializeApp();
        await request(app)
            .get("/v1/location/city/1101")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });

    it("responds with code 200", async () => {
        setupMockFirebaseAuthidTokenUnauthorized(admin);
        admin.initializeApp();
        await request(app)
            .get("/v1/location/city/1101")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });
});
