"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const app_1 = (0, tslib_1.__importDefault)(require("@server/app"));
const supertest_1 = (0, tslib_1.__importDefault)(require("supertest"));
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
describe('POST /v1/authentication/signup', () => {
    it('responds with code 400', () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default)
            .post('/v1/authentication/signup')
            .expect(http_status_1.default.BAD_REQUEST);
    }));
    // Example test signup, 
    // it('responds with code 200', async () => {
    //     const body = { email: "email@email.com" };
    //     await request(app)
    //         .post('/v1/authentication/signup')
    //         .send(body)
    //         .expect(httpStatus.OK);
    // });
});
//# sourceMappingURL=auth.spec.js.map