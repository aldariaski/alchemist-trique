"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const app_1 = (0, tslib_1.__importDefault)(require("@server/app"));
const supertest_1 = (0, tslib_1.__importDefault)(require("supertest"));
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
<<<<<<< HEAD
// import sinon from 'sinon'
// import functions from 'firebase-functions-test';
// import * as admin from 'firebase-admin';
describe('GET /', () => {
    it('responds with code 200', () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default).get('/').expect(http_status_1.default.OK);
    }));
});
// describe('UNAUTHORIZED API Request', () => { beforeAll(async () => {
//     const testEnv = functions({
//         databaseURL: 'https://firestarter-96e46.firebaseio.com',
//         storageBucket: 'firestarter-96e46.appspot.com',
//         projectId: 'firestarter-96e46',
//       }, './service-account.json');
//     // Provide 3rd party API keys
//     testEnv.mockConfig({ someapi: { key: 'abc123' }});
//     admin.initializeApp()
//     // sinon.stub(admin, 'initializeApp');
// })
// it('responds with code 200', async () => {
//     await request(app).get('/').expect(httpStatus.OK);
// });
it('responds with code 404', () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
    yield (0, supertest_1.default)(app_1.default).get('/test').expect(http_status_1.default.UNAUTHORIZED);
}));
// });
=======
<<<<<<< HEAD
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
=======
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
describe("GET /", () => {
    it("responds with code 200", () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default)
            .get("/")
            .expect(http_status_1.default.OK);
    }));
});
describe("GET /test", () => {
    it("responds with code 401", () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default)
            .get("/test")
            .expect(http_status_1.default.UNAUTHORIZED);
    }));
});
describe("GET /v1/authentication/notfound", () => {
    it("responds with code 404", () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default)
            .get("/v1/authentication/notfound")
            .expect(http_status_1.default.NOT_FOUND);
    }));
});
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
=======
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
//# sourceMappingURL=app.spec.js.map