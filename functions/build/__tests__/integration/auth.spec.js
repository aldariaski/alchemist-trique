"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const app_1 = (0, tslib_1.__importDefault)(require("@server/app"));
const supertest_1 = (0, tslib_1.__importDefault)(require("supertest"));
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
describe('GET /', () => {
    it('responds with code 200', () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        supertest_1.default;
        yield (0, supertest_1.default)(app_1.default).get('/authentication/signUp').expect(http_status_1.default.OK)
            .set({
            'Authorization': 'Bearer ',
            'Accept': 'application/json',
        });
    }));
});
//# sourceMappingURL=auth.spec.js.map