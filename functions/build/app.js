"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const express_1 = (0, tslib_1.__importDefault)(require("express"));
const dotenv_1 = (0, tslib_1.__importDefault)(require("dotenv"));
const helmet_1 = (0, tslib_1.__importDefault)(require("helmet"));
const cors_1 = (0, tslib_1.__importDefault)(require("cors"));
const xss_clean_1 = (0, tslib_1.__importDefault)(require("xss-clean"));
const compression_1 = (0, tslib_1.__importDefault)(require("compression"));
const validate_firebase_1 = require("./middlewares/validate.firebase");
const v1_1 = (0, tslib_1.__importDefault)(require("./routes/v1"));
const commons_1 = require("./commons");
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const error_1 = require("./middlewares/error");
const config_1 = (0, tslib_1.__importDefault)(require("./config/config"));
const projectId = process.env.GCLOUD_PROJECT;
const isDevelopment = projectId === config_1.default.DEV_PROJECT_ID;
const isStaging = projectId === config_1.default.STG_PROJECT_ID;
const isProduction = projectId === config_1.default.PROD_PROJECT_ID;
// load envs, should be at the very beginning of program
dotenv_1.default.config();
const app = (0, express_1.default)();
// secure request headers
app.use((0, helmet_1.default)());
// parse json request body
app.use(express_1.default.json());
// parse urlencoded request body
app.use(express_1.default.urlencoded({ extended: true }));
// sanitize request data,
app.use((0, xss_clean_1.default)());
// gzip compression
app.use((0, compression_1.default)());
// enable cors
app.use((0, cors_1.default)({ origin: true }));
// root
app.get("/", (_, res) => {
    res.send(`Welcome to Trique Zeus Service (${isDevelopment ? "Development" : isStaging ? "Staging" : isProduction ? "Production" : "Local"} playground)`);
});
// validate id token
app.use(validate_firebase_1.validateFirebaseIdToken);
// v1 api routes
app.use("/v1", v1_1.default);
// send back a 404 error for any unknown api request
app.use((_req, _res, next) => {
    next(new commons_1.ApiError(http_status_1.default.NOT_FOUND, "Not found", true));
});
// handle error
app.use(error_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map