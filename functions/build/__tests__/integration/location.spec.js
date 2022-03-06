"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const app_1 = (0, tslib_1.__importDefault)(require("@server/app"));
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const supertest_1 = (0, tslib_1.__importDefault)(require("supertest"));
describe("GET /v1/location/province", () => {
    it("responds with code 200", () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default)
            .get("/v1/location/province")
            .expect(http_status_1.default.OK);
    }));
});
describe("GET /v1/location/province/:pathId", () => {
    it("responds with code 404", () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default)
            .get("/v1/location/province/999999")
            .expect(http_status_1.default.NOT_FOUND);
    }));
    it("responds with code 200", () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        yield (0, supertest_1.default)(app_1.default)
            .get("/v1/location/province/11")
            .expect(http_status_1.default.OK);
    }));
});
//# sourceMappingURL=location.spec.js.map