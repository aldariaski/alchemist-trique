"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const index_1 = (0, tslib_1.__importDefault)(require("@server/index"));
describe('GET /', () => {
    it('responds with code 200', () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield request(index_1.default).get('/').expect(httpStatus.OK);
    }));
});
describe('Unknown API Request', () => {
    it('responds with code 404', () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield request(index_1.default).get('/test').expect(httpStatus.NOT_FOUND);
    }));
});
//# sourceMappingURL=auth.spec.js.map