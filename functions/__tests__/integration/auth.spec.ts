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

describe("POST /v1/authentication/signup", () => {
    setupMockFirebaseAuthAndFirestoreSuccess(admin)
    admin.initializeApp()
    it("responds with code 400", async () => {
        await request(app)
            .post("/v1/authentication/signup")
            .expect(httpStatus.BAD_REQUEST);
    });

    it("responds with code 201", async () => {

        jest.setTimeout(6000);

        const body = {
            email: "email",
            name: "name",
            password: "password",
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

    it("responds with code 404, Bad cityCode", async () => {
        jest.setTimeout(6000);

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
        jest.setTimeout(6000);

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

describe("POST /v1/authentication/signup failed", () => {

    beforeAll(() => {
        setupMockFirebaseAuthAndFirestoreFailed(admin)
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
            .post("/v1/authentication/signup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});

describe("POST /v1/authentication/PAsignup", () => {
    setupMockFirebaseAuthAndFirestoreSuccess(admin)
    admin.initializeApp()
    it("responds with code 400", async () => {
        await request(app)
            .post("/v1/authentication/PAsignup")
            .expect(httpStatus.BAD_REQUEST);
    });

    it("responds with code 201", async () => {

        jest.setTimeout(6000);

        const body = {
            coname: "name",
            coemail: "email",
            password: "password",
            cophoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "11",
            cityCode: "1101",
            codoc: "1101",
            npwp: "1101",
            pername: "name",
            peremail: "email",
            perNumber: "phoneNumber",
        };

        await request(app)
            .post("/v1/authentication/PAsignup")
            .send(body)
            .expect(httpStatus.CREATED);
    });

    it("responds with code 404, Bad cityCode", async () => {
        jest.setTimeout(6000);

        const body = {
            coname: "name",
            coemail: "email",
            password: "password",
            cophoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "11",
            cityCode: "cityCode",
            codoc: "1101",
            npwp: "1101",
            pername: "name",
            peremail: "email",
            perNumber: "phoneNumber"
        };

        await request(app)
            .post("/v1/authentication/PAsignup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });

    it("responds with code 404, Bad provinceCode", async () => {
        jest.setTimeout(6000);

        const body = {
            coname: "name",
            coemail: "email",
            password: "password",
            cophoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "999999999",
            cityCode: "1101",
            codoc: "1101",
            npwp: "1101",
            pername: "name",
            peremail: "email",
            perNumber: "phoneNumber"
        };

        await request(app)
            .post("/v1/authentication/signup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});

describe("POST /v1/authentication/PAsignup failed", () => {

    beforeAll(() => {
        setupMockFirebaseAuthAndFirestoreFailed(admin)
        admin.initializeApp()
    })

    it("responds with code 404", async () => {

        const body = {
            coname: "name",
            coemail: "email",
            password: "password",
            cophoneNumber: "phoneNumber",
            province: "province",
            city: "city",
            provinceCode: "among",
            cityCode: "cityCode",
            codoc: "1101",
            npwp: "1101",
            pername: "name",
            peremail: "email",
            perNumber: "phoneNumber"
        };

        await request(app)
            .post("/v1/authentication/PAsignup")
            .send(body)
            .expect(httpStatus.BAD_REQUEST);
    });
});