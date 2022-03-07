"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationController = void 0;
const tslib_1 = require("tslib");
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const commons_1 = require("../commons");
const location_service_1 = require("../services/location.service");
const LocationController = {
    getProvinces: (req, res, next) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        try {
            req;
            const result = yield location_service_1.LocationService.getProvinces();
            res.status(http_status_1.default.CREATED).json(commons_1.Http.response(true, "Successfully get provinces", result));
        }
        catch (e) {
            console.log(e);
            next(e);
        }
    }),
    getProvinceById: (req, res, next) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        try {
            const result = yield location_service_1.LocationService.getProvinceById(req.params);
            res.status(http_status_1.default.CREATED).json(commons_1.Http.response(true, "Successfully get province", result));
        }
        catch (e) {
            console.log(e);
            next(e);
        }
    }),
};
exports.LocationController = LocationController;
//# sourceMappingURL=location.controller.js.map