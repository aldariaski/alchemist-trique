"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenticationController = void 0;
const tslib_1 = require("tslib");
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const http_1 = require("../commons/http");
const authentication_service_1 = require("../services/authentication.service");
const firebase_functions_1 = (0, tslib_1.__importDefault)(require("firebase-functions"));
const AuthenticationController = {
    signUp: (req, res, next) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        try {
            yield authentication_service_1.AuthenticationService.signUp(req.body);
            res.status(http_status_1.default.CREATED).json(http_1.Http.response(true, "Successfully sign up", null));
        }
        catch (error) {
            firebase_functions_1.default.logger.log(error);
            next(error);
        }
    }),
    pasignUp: (req, res, next) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        try {
            yield authentication_service_1.AuthenticationService.pasignUp(req.body);
            res.status(http_status_1.default.CREATED).json(http_1.Http.response(true, "Successfully sign up", null));
        }
        catch (error) {
            firebase_functions_1.default.logger.log(error);
            next(error);
        }
    })
};
exports.AuthenticationController = AuthenticationController;
//# sourceMappingURL=authentication.controller.js.map
