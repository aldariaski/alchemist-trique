"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenticationService = void 0;
const tslib_1 = require("tslib");
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const commons_1 = require("../commons");
const admin = (0, tslib_1.__importStar)(require("firebase-admin"));
const db_1 = require("../utils/db");
const AuthenticationService = {
    signUp: (data) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        try {
            admin.auth().createUser({
                email: "email",
                password: "password",
                emailVerified: false
            });
            yield db_1.db.users.add({
                name: data.name,
                email: data.email,
                password: data.password,
                phoneNumber: data.phoneNumber,
                province: data.province,
                city: data.city
            });
            return;
        }
        catch (error) {
            console.log(error);
            throw new commons_1.ApiError(http_status_1.default.BAD_REQUEST, "Bad Request", true);
        }
    }),
    pasignUp: (data) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
        try {
            admin.auth().createUser({
                email: "email",
                password: "password",
                emailVerified: false
            });
            yield db_1.db.users.add({
                name: data.name,
                email: data.email,
                password: data.password,
                phoneNumber: data.phoneNumber,
                province: data.province,
                city: data.city,
                provinceCode: data.provinceCode,
                cityCode: data.cityCode,
                codoc: data.codoc,
                npwp: data.npwp,
                pername: data.pername,
                peremail: data.peremail,
                perNumber: data.perNumber,
            });
            return;
        }
        catch (error) {
            console.log(error);
            throw new commons_1.ApiError(http_status_1.default.BAD_REQUEST, "Bad Request", true);
        }
    })
};
exports.AuthenticationService = AuthenticationService;
//# sourceMappingURL=authentication.service.js.map