import app from "@server/app"
import request from "supertest"
import httpStatus from "http-status"
import * as admin from "firebase-admin";
jest.mock("firebase-admin")
jest.mock("firebase-functions")
jest.mock("axios")


const setupMockFirebaseAuthAndFirestoreSuccess = admin => {
    const firestore = jest.fn();
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => firestore.mockImplementationOnce(() => {
            return {
                collection: jest.fn().mockImplementationOnce(() => {
                    return {
                        add: jest.fn(() => {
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

const setupMockFirebaseCreateAntrian = admin => {
    const auth = jest.fn();
    const firestore = jest.fn();
    const limit = jest.fn(() => {
        return {
            get: jest.fn(() => {
                return {
                    empty: true
                }
            })
        }
    })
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
        get: jest.fn(() => {
            return firestore.mockImplementationOnce(() => {
                return {
                    collection: jest.fn(() => {
                        return {
                            doc: jest.fn(() => {
                                return {
                                    collection: jest.fn(() => {
                                        return {
                                            where: jest.fn(() => {
                                                return {
                                                    orderBy: jest.fn(() => {
                                                        return {
                                                            limit: limit,
                                                        }
                                                    }),
                                                    where: jest.fn(() => {
                                                        return {
                                                            limit: limit,
                                                        }
                                                    })
                                                }
                                            }),
                                            orderBy: jest.fn(() => {
                                                return {
                                                    limit: jest.fn(() => {
                                                        return {
                                                            get: jest.fn(() => {
                                                                return {
                                                                    empty: true
                                                                }
                                                            })
                                                        }
                                                    })
                                                }
                                            }),
                                            add: jest.fn()
                                        }
                                    }),
                                    update: jest.fn(),
                                    where: jest.fn(() => {
                                        return {
                                            where: jest.fn(() => {
                                                return {
                                                    limit: limit,
                                                }
                                            })
                                        }
                                    })
                                }
                            })
                        }
                    }),
                    FieldValue: {
                        arrayUnion: jest.fn()
                    }

                }
            }
            )
        })
    })
}

const setupMockFirebaseFirestoreGetQueueSuccess = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    collection: jest.fn(() => {
                        return {
                            limit: jest.fn(() => {
                                return {
                                    get: jest.fn(() => {
                                        return {
                                            empty: false,
                                            docs: [
                                                {
                                                    data: jest.fn(() => {
                                                        return {
                                                            name: 'queue mocked',
                                                            description: 'nothing'
                                                        }
                                                    }),
                                                    id: 'mockedId'
                                                }
                                            ],
                                        }
                                    })
                                }
                            })
                        }
                    })
                }
            })
        }),
        configurable: true
    });
};

describe("POST /v1/queue/", () => {
    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 401", async () => {
        await request(app)
            .post("/v1/queue/")
            .expect(httpStatus.UNAUTHORIZED);
    });

})


describe("POST /v1/queue/take Negative test", () => {
    beforeAll(() => {

        setupMockFirebaseAuthidTokenSuccess(admin)
        setupMockFirebaseAuthAndFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 401", async () => {

        const body = {
            antrianId: "cRlasZ84ZwrmXe9ekRwl"
        }

        await request(app)
            .post("/v1/queue/take")
            .send(body)
            .expect(httpStatus.UNAUTHORIZED);
    });

})

describe("POST /v1/queue/ Positive test", () => {
    beforeAll(() => {

        setupMockFirebaseAuthidTokenSuccess(admin)
        setupMockFirebaseAuthAndFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 201", async () => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()

        const body = {
            queueId: "cRlasZ84ZwrmXe9ekRwl"
        }

        await request(app)
            .post("/v1/queue/")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body)
            .expect(httpStatus.CREATED);
    });

})

describe("POST /v1/queue/take Positive test", () => {
    beforeAll(() => {
        setupMockFirebaseCreateAntrian(admin)
        admin.initializeApp()
    })

    it("responds with code 201", async () => {

        const body = {
            queueId: "cRlasZ84ZwrmXe9ekRwl"
        }

        await request(app)
            .post("/v1/queue/take")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
})

describe("GET /v1/queue Negative test", () => {
    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 400", async () => {
        await request(app)
            .get("/v1/queue/")
            .set({ Authorization: "Bearer dummyToken" })
            .send()
            .expect(httpStatus.BAD_REQUEST);
    });
})

describe("GET /v1/queue Positive test", () => {
    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        setupMockFirebaseFirestoreGetQueueSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 201", async () => {
        await request(app)
            .get("/v1/queue/")
            .set({ Authorization: "Bearer dummyToken" })
            .send()
            .expect(httpStatus.OK);
    });
})

describe("GET /v1/queue/:path tests", () => {

    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 400", async () => {
        await request(app)
            .get("/v1/queue/123")
            .set({ Authorization: "Bearer dummyToken" })
            .send()
            .expect(httpStatus.BAD_REQUEST);
    });
})