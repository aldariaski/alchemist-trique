import app from "@server/app"
import request from "supertest"
import httpStatus from "http-status"
import * as admin from "firebase-admin";
// import * as functions from "firebase-functions";
jest.mock("firebase-admin")
jest.mock("firebase-functions")

const setupMockFirebaseAuthAndFirestoreSuccess = admin => {
    const firestore = jest.fn();
    const auth = jest.fn();
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => firestore.mockImplementationOnce(() => {
            return {
                collection: jest.fn().mockImplementationOnce(() => {
                    return {
                        add: jest.fn()
                    }
                })
            }
        })),
        configurable: true
    });
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    createUser: jest.fn()
                }
            })
        }),
        configurable: true
    });
};

const setupMockFirebaseAuthResolvedAndFirestoreSuccess = admin => {
    const firestore = jest.fn();
    const auth = jest.fn();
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
                                set: jest.fn(() => {
                                    return {
                                        catch: jest.fn()
                                    }
                                })
                            }
                        }) 
                    }
                })
            }
        })),
        configurable: true
    });
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    createUser: jest.fn().mockImplementation(() => Promise.resolve({"uid": "mockedUID"}))
                }
            })
        }),
        configurable: true
    });
};

const setupMockFirebaseCreateUser = admin => {
    const firestore = jest.fn();
    const auth = jest.fn();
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
                                set: jest.fn(() => {
                                    return {
                                        catch: jest.fn()
                                    }
                                })
                            }
                        })
                    }
                })
            }
        })),
        configurable: true
    });
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    createUser: jest.fn().mockImplementation(() => Promise.resolve({"uid": "mockedUID"}))
                }
            })
        }),
        configurable: true
    });
}

/*const setupMockFirebaseAuthVerify = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    verify: jest.fn()
                }
            })
        }),
        configurable: true
    });
};*/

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


describe("POST /v1/authentication/PAsignup Negative Case", () => {
    beforeEach(() => {    
        setupMockFirebaseAuthAndFirestoreSuccess(admin)
        admin.initializeApp()
    })


    it("responds with code 400", async () => {
        await request(app)
            .post("/v1/authentication/PAsignup")
            .expect(httpStatus.BAD_REQUEST);
    });

    it("responds with code 404, Bad cityCode", async () => {
        jest.setTimeout(6000);

        const body = {
            companyName: "companyName",
                companyEmail: "companyEmail",
                password: "password",
                companyLogo: null,
                phoneNumber: "phoneNumber",
                province: "province",
                city: "city",
                provinceCode: "11",
                cityCode: "123123123",
                documentType: "SIUP",
                documentNumber: "documentNumber",
                npwp: "npwp",
                perName: "perName",
                perEmail: "perEmail",
                perPhoneNumber: "perPhoneNumber",
        };

        await request(app)
            .post("/v1/authentication/PAsignup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });

    it("responds with code 404, Bad provinceCode", async () => {
        jest.setTimeout(6000);

        const body = {
            companyName: "companyName",
                companyEmail: "companyEmail",
                password: "password",
                phoneNumber: "phoneNumber",
                province: "province",
                city: "city",
                provinceCode: "11",
                cityCode: "1101",
                documentType: "SIUP",
                documentNumber: "documentNumber",
                npwp: "npwp",
                perName: "perName",
                perEmail: "perEmail",
                perPhoneNumber: "perPhoneNumber",
        };

        await request(app)
            .post("/v1/authentication/PAsignup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});

describe("POST /v1/authentication/PAsignup Positive Case", () => {

    beforeAll(() => {
        setupMockFirebaseAuthResolvedAndFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 201", async () => {

        const body = {
            companyName: "companyName",
                companyEmail: "companyEmail",
                password: "password",
                phoneNumber: "phoneNumber",
                province: "province",
                city: "city",
                provinceCode: "11",
                cityCode: "1101",
                documentType: "SIUP",
                documentNumber: "documentNumber",
                npwp: "npwp",
                perName: "perName",
                perEmail: "perEmail",
                perPhoneNumber: "perPhoneNumber",
        };

        await request(app)
            .post("/v1/authentication/PAsignup")
            .send(body)
            .expect(httpStatus.CREATED);
    });
});

describe("POST /v1/authentication/verify Positive Case", () => {

    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 201", async () => {
        setupMockFirebaseCreateUser(admin);

        await request(app)
            .post("/v1/authentication/verify")
            .set({perEmail: "perEmail", Authorization: "Bearer dummyToken"})
            .expect(httpStatus.BAD_REQUEST);
    });
});
