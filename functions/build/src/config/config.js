"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const dotenv_1 = (0, tslib_1.__importDefault)(require("dotenv"));
dotenv_1.default.config();
exports.default = {
    PROJECT_ID: process.env.GCP_PROJECT,
    DEV_PROJECT_ID: "trique-development",
    STG_PROJECT_ID: "trique-staging",
    PROD_PROJECT_ID: "trique-production",
    FIREBASE_SERVICE_API_KEY: process.env.FIREBASE_SERVICE_API_KEY,
    LOCAL_STORAGE_BUCKET: process.env.LOCAL_STORAGE_BUCKET,
};
//# sourceMappingURL=config.js.map