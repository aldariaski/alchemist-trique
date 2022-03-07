"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationService = void 0;
const tslib_1 = require("tslib");
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const error_1 = require("../commons/error");
const underscore_1 = (0, tslib_1.__importDefault)(require("underscore"));
const provinceData = (0, tslib_1.__importStar)(require("../data/province_data.json"));
const LocationService = {
    getProvinces: () => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        try {
            const provinces = provinceData.data;
            return provinces;
        }
        catch (e) {
            console.log(e);
            throw new error_1.ApiError(http_status_1.default.BAD_REQUEST, "Bad Request", true);
        }
    }),
    getProvinceById: (code) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        const provinces = provinceData.data;
        const province = underscore_1.default.where(provinces, { Code: parseInt(code) });
        if (province.length === 0)
            throw new error_1.ApiError(http_status_1.default.NOT_FOUND, "Not Found", true);
        return province[0];
    }),
};
exports.LocationService = LocationService;
//# sourceMappingURL=location.service.js.map