import app from "@server/app"
import request from "supertest"
import httpStatus from "http-status"
// import sinon from "sinon"
// import functions from "firebase-functions-test";
// import * as admin from "firebase-admin";

describe("GET /", () => {
    it("responds with code 200", async () => {
        await request(app).get("/").expect(httpStatus.OK);
    });
});

// describe("UNAUTHORIZED API Request", () => { beforeAll(async () => {
//     const testEnv = functions({
//         databaseURL: "https://firestarter-96e46.firebaseio.com",
//         storageBucket: "firestarter-96e46.appspot.com",
//         projectId: "firestarter-96e46",
//       }, "./service-account.json");
    
    
//     // Provide 3rd party API keys
//     testEnv.mockConfig({ someapi: { key: "abc123" }});
//     admin.initializeApp()
//     // sinon.stub(admin, "initializeApp");
// })
// it("responds with code 200", async () => {
//     await request(app).get("/").expect(httpStatus.OK);
// });
    it("responds with code 404", async () => {
        await request(app).get("/test").expect(httpStatus.UNAUTHORIZED);
    });

    it("api error", async () => {
        await request(app).get("/v1/authentication/coba").expect(httpStatus.NOT_FOUND);
    });
// });
