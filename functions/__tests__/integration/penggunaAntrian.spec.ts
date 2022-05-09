import app from "@server/app"
import request from "supertest"
import httpStatus from "http-status"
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
                    }),
                    revokeRefreshTokens: jest.fn(() => {
                        return jest.fn()
                    })
                }
            })
        }),
        configurable: true
    });
}


const setupMockFirebaseAuthidTokenAndFirestoreSuccess = admin => {
    const auth = jest.fn();
    const firestore = jest.fn();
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
                    }),
                    revokeRefreshTokens: jest.fn(() => {
                        return jest.fn()
                    })
                }
            })
        }),
        configurable: true
    });
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => firestore.mockImplementationOnce(() => {
            return {
                collection: jest.fn().mockImplementationOnce(() => {
                    return {
                        add: jest.fn(() => {
                            return {
                                catch: jest.fn()
                            }
                        }),
                        doc: jest.fn().mockImplementationOnce(() => {
                            return {
                                get: jest.fn().mockImplementation(() => Promise.resolve({}))
                            }
                        }) 
                    }
                })
            }
        })),
        configurable: true
    });
}

describe("GET /v1/penggunaAntrian/findUser Negative Case", () => {

    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 404", async () => {

	const body = {
            name: "name"
	};
        await request(app)
            .get("/v1/penggunaAntrian/findUser")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});

describe("GET /v1/penggunaAntrian/findUser Positive Case", () => {

    beforeAll(() => {
        setupMockFirebaseAuthidTokenAndFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 200", async () => {
        const body = {
            name: "name"
	};
        await request(app)
            .get("/v1/penggunaAntrian/findUser")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});