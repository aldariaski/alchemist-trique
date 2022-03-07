"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.string = exports.object = void 0;
const tslib_1 = require("tslib");
const joi_1 = (0, tslib_1.__importDefault)(require("joi"));
const object = (keys) => joi_1.default.object().keys(keys);
exports.object = object;
exports.string = joi_1.default.string().trim();
//# sourceMappingURL=general.validation.js.map