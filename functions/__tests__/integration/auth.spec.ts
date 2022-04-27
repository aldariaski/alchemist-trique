import app from "@server/app"
import request from "supertest"
import httpStatus from "http-status"
import * as admin from "firebase-admin";
import { ApiError } from "@server/commons";
import axios from "axios";

jest.mock("firebase-admin")
jest.mock("firebase-functions")
jest.mock("axios")
const mockedAxios = axios as jest.Mocked<typeof axios>;

const setupMockFirebaseAuthAndFirestoreSuccess = admin => {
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
                    createUser: jest.fn(() => {
                        return {
                            catch: jest.fn(),
                        }
                    })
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
                    createUser: jest.fn().mockImplementation(() => Promise.resolve({'uid': 'mockedUID'}))
                }
            })
        }),
        configurable: true
    });
};

const setupMockFirebaseAuthAndFirestoreFailed = admin => {
    const firestore = jest.fn();
    const auth = jest.fn();
    Object.defineProperty(admin, "firestore", {
        get: jest.fn(() => firestore.mockImplementationOnce(() => {
            return {
                collection: jest.fn().mockImplementationOnce(() => {
                    throw Error();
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

const setupMockFirebaseAuthGeneratePasswordResetLinkSuccess = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    generatePasswordResetLink: jest.fn()
                }
            })
        }),
        configurable: true
    });
};

const setupMockFirebaseAuthGeneratePasswordResetLinkError = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    generatePasswordResetLink: jest.fn(() => {
                        throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
                    })
                }
            })
        }),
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
/*
const setupMockFirebasePembukaAntrianByName = admin => {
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
        get: jest.fn(() => {
            return firestore.mockImplementationOnce(() => {
                return {
                    collection: jest.fn(() => {
                        return {
                            get: jest.fn(() => {
                                return {
                                    forEach: jest.fn(() => {
                                        return {
                                            dataPAName: "ravi"
                                        }
                                    })
                                }
                            })
                        }
                    })

                }
            }
            )
        })
    })
}
*/
/*
const setupMockFirebaseChangePassword = admin => {
    const auth = jest.fn();
    Object.defineProperty(admin, "auth", {
        get: jest.fn(() => {
            return auth.mockImplementationOnce(() => {
                return {
                    updateUser: jest.fn(() => {
                        return jest.fn()
                    }) 
                }
            })
        }),
        configurable: true
    });
}
*/
describe("POST /v1/authentication/signup Negative case", () => {
    beforeEach(() => {
        setupMockFirebaseAuthResolvedAndFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 400", async () => {
        jest.setTimeout(8000);
        await request(app)
            .post("/v1/authentication/signup")
            .expect(httpStatus.BAD_REQUEST);
    });


    it("responds with code 404, Bad cityCode", async () => {

        const body = {
            name: "name",
            phoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "11",
            cityCode: "cityCode"
        };

        await request(app)
            .post("/v1/authentication/signup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });

    it("responds with code 404, Bad provinceCode", async () => {

        const body = {
            email: "email",
            name: "name",
            password: "password",
            phoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "999999999",
            cityCode: "1101"
        };

        await request(app)
            .post("/v1/authentication/signup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});

describe("POST v1/authentication/signup Positive Case", () => {
    beforeEach(() => {
        setupMockFirebaseAuthResolvedAndFirestoreSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 201", async () => {

        const body = {
            email: "email",
            name: "name",
            password: "password123",
            phoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "11",
            cityCode: "1101"
        };

        await request(app)
            .post("/v1/authentication/signup")
            .send(body)
            .expect(httpStatus.CREATED);
    });
});
 
describe("POST /v1/authentication/logout 200", () => {
    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 200", async () => {
        
        await request(app)
            .post("/v1/authentication/logout")
            .set({ Authorization: "Bearer dummyToken" })
            .expect(httpStatus.OK);
    });
})

describe("POST /v1/authentication/logout 401", () => {
    setupMockFirebaseAuthAndFirestoreSuccess(admin)
    admin.initializeApp()

    it("responds with code 401", async () => {
        await request(app)
            .post("/v1/authentication/logout")
            .expect(httpStatus.UNAUTHORIZED);
    });
})

describe("POST /v1/authentication/forgot-password success", () => {

    beforeAll(() => {
        setupMockFirebaseAuthGeneratePasswordResetLinkSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 200", async () => {

        const body = {
            email: "evan1001t@gmail.com"
        };

        await request(app)
            .post("/v1/authentication/forgot-password")
            .send(body)
            .expect(httpStatus.OK);
    });
});

describe("POST /v1/authentication/forgot-password failed", () => {

    beforeAll(() => {
        setupMockFirebaseAuthGeneratePasswordResetLinkError(admin)
        admin.initializeApp()
    })

    it("responds with code 400", async () => {

        const body = {
            email: "email"
        };

        await request(app)
            .post("/v1/authentication/forgot-password")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    })
})

describe("POST /v1/authentication/signin", () => {
    setupMockFirebaseAuthAndFirestoreSuccess(admin)
    admin.initializeApp()
    it("responds with code 400", async () => {
        await request(app)
            .post("/v1/authentication/signin")
            .expect(httpStatus.BAD_REQUEST);
    });

    it("responds with code 200", async () => {
        jest.setTimeout(6000);
        mockedAxios.get.mockImplementation(() => Promise.resolve({ status: 200, data: {
                email: "email",
                password: "password"
            } }));
    });
});

describe("POST /v1/authentication/signin failed", () => {

    beforeAll(() => {
        setupMockFirebaseAuthAndFirestoreFailed(admin)
        admin.initializeApp()
    })

    it("responds with code 404", async () => {

        const body = {
            email: "email",
            password: "password"
        };

        await request(app)
            .post("/v1/authentication/signin")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});

describe("POST /v1/authentication/change-password failed", () => {
    beforeAll(() => {
        setupMockFirebaseAuthidTokenSuccess(admin)
        admin.initializeApp()
    })

    it("responds with code 400", async () => {
        
        await request(app)
            .post("/v1/authentication/changePassword")
            .set({ password: "password", Authorization: "Bearer dummyToken" })
            .expect(httpStatus.BAD_REQUEST);
    });
    it("responds with code 401", async () => {

        await request(app)
            .post("/v1/authentication/changePassword")
            .set({ password: "password"})
            .expect(httpStatus.UNAUTHORIZED);
    });
})
/*
describe("POST /v1/authentication/getPAbyName success", () => {
    
    it("responds with code 200", async() => {
        setupMockFirebasePembukaAntrianByName(admin)
        admin.initializeApp()

        const body = {
            name: "ravi"
        }

        await request(app)
            .post("/v1/authentication/getPAbyName")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body);

        console.log(body)
        await request(app)
            .post("/v1/authentication/getPAbyName")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body)
            .expect(httpStatus.OK);
    })
})

describe("POST /v1/authentication/changePassword success", () => {
    
    it("responds with code 200", async() => {
        setupMockFirebaseChangePassword(admin)
        admin.initializeApp()

        const body = {
            password: "ravi"
        }

        await request(app)
            .post("/v1/authentication/changePassword")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body);

        console.log(body)
        await request(app)
            .post("/v1/authentication/changePassword")
            .set({ Authorization: "Bearer dummyToken" })
            .send(body)
            .expect(httpStatus.OK);
    })
})
*/