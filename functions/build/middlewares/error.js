"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const tslib_1 = require("tslib");
const axios_1 = (0, tslib_1.__importDefault)(require("axios"));
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const commons_1 = require("../commons");
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, _req, res, next) => {
    var _a, _b, _c, _d, _e;
    let { statusCode = 500, message } = err;
    const { isOperational = false } = err;
    if (!isOperational) {
        statusCode = http_status_1.default.INTERNAL_SERVER_ERROR;
        message = http_status_1.default[http_status_1.default.INTERNAL_SERVER_ERROR];
    }
    else {
        if (axios_1.default.isAxiosError(err) && typeof err.response !== "undefined") {
            statusCode = (_a = err.response) === null || _a === void 0 ? void 0 : _a.status;
            message = (_e = (_d = (_c = (_b = err.response) === null || _b === void 0 ? void 0 : _b.data) === null || _c === void 0 ? void 0 : _c.meta) === null || _d === void 0 ? void 0 : _d.message) !== null && _e !== void 0 ? _e : "failed";
        }
    }
    console.error(err);
    res.status(statusCode).send(commons_1.Http.response(false, message));
    next();
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=error.js.map