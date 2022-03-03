"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const app_1 = (0, tslib_1.__importDefault)(require("@server/app"));
const supertest_1 = (0, tslib_1.__importDefault)(require("supertest"));
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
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
//# sourceMappingURL=app.spec.js.map