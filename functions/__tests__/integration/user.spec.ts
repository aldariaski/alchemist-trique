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


const setupMockFirestoreUpdateUserSuccess = admin => {
    const firestore = jest.fn();
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => firestore.mockImplementationOnce(() => {
            return {
                collection: jest.fn().mockImplementationOnce(() => {
                    return {
                        doc: jest.fn().mockImplementationOnce(() => {
                            return {
                                update: jest.fn()
                            }
                        }) 
                    }
                })
            }
        })),
        configurable: true
    });
}


const setupMockFirestoreUpdateUserFailed = admin => {
    const firestore = jest.fn();
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => firestore.mockImplementationOnce(() => {
            return {
                collection: jest.fn().mockImplementationOnce(() => {
                    return {
                        doc: jest.fn().mockImplementationOnce(() => {
                            throw Error
                        }) 
                    }
                })
            }
        })),
        configurable: true
    });
}

describe("GET /v1/users/detail/:pathId Negative Case", () => {

    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 404", async () => {

        await request(app)
            .get("/v1/users/detail/123asd")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.BAD_REQUEST);
    });
});

describe("GET /v1/users/detail/:pathId Positive Case", () => {

    beforeAll(() => {
        setupMockFirebaseAuthidTokenAndFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 200", async () => {
        await request(app)
            .get("/v1/users/detail/123asd")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });
});


describe("PUT /v1/users Positive Case", () => {

    beforeAll(() => {
        setupMockFirestoreUpdateUserSuccess(admin)
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 200", async () => {
        const body = {
            "name": "Fauzi Ridwan",
            "email": "evan1001t@gmail.com",
            "phoneNumber": "087816649043",
            "province": "JAWA BARAT",
            "city": "SUKABUMI",
            "provinceCode": "11",
            "cityCode": "1111"
        };

        await request(app)
            .put("/v1/users")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body)
            .expect(httpStatus.OK);
    });
});


describe("PUT /v1/users Negative Case", () => {

    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        setupMockFirestoreUpdateUserFailed(admin)
        admin.initializeApp()
    })

    it("responds with code 400", async () => {
        await request(app)
            .put("/v1/users")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.BAD_REQUEST);
    });
});