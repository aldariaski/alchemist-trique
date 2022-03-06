"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const joi_1 = (0, tslib_1.__importDefault)(require("joi"));
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const util_1 = require("./util");
const error_1 = require("./error");
const validate = (schema) => (req, _res, next) => {
    const validSchema = util_1.Util.pick(schema, ["params", "query", "body"]);
    const object = util_1.Util.pick(req, Object.keys(validSchema));
    const { value, error } = joi_1.default.compile(validSchema)
        .prefs({ errors: { label: "key" } })
        .validate(object);
    if (error) {
        const errorMessage = error.details.map((details) => details.message).join(", ");
        return next(new error_1.ApiError(http_status_1.default.BAD_REQUEST, errorMessage, true));
    }
    Object.assign(req, value);
    return next();
};
exports.default = validate;
//# sourceMappingURL=validate.js.map