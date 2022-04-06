import httpStatus from "http-status"
import app from "@server/app"
import request from "supertest"
import * as admin from "firebase-admin";
// import * as functions from "firebase-functions";
jest.mock("firebase-admin")
jest.mock("firebase-functions")
jest.mock("axios")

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
                            catch: jest.fn()
                        }
                    })
                }
            })
        }),
        configurable: true
    });
};

describe("POST /v1/queue/createQueue", () => {
    beforeAll(() => {
        setupMockFirebaseAuthAndFirestoreSuccess(admin)
        admin.initializeApp()
    })
    
    it("responds with code 401", async () => {
        await request(app)
            .post("/v1/queue/createQueue")
            .expect(httpStatus.UNAUTHORIZED);
    });
    
})