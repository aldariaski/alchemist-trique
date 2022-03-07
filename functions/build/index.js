"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const functions = (0, tslib_1.__importStar)(require("firebase-functions"));
const admin = (0, tslib_1.__importStar)(require("firebase-admin"));
const config_1 = (0, tslib_1.__importDefault)(require("./config/config"));
const projectId = process.env.GCLOUD_PROJECT;
functions.logger.log("projectId", projectId);
const isDevelopment = projectId === config_1.default.DEV_PROJECT_ID;
const isStaging = projectId === config_1.default.STG_PROJECT_ID;
const isProduction = projectId === config_1.default.PROD_PROJECT_ID;
let firebaseConfig;
if (isDevelopment) {
    firebaseConfig = functions.config().firebase;
}
else if (isStaging) {
    firebaseConfig = functions.config().firebase;
}
else if (isProduction) {
    firebaseConfig = functions.config().firebase;
}
else {
    firebaseConfig = {
        storageBucket: config_1.default.LOCAL_STORAGE_BUCKET,
    };
}
admin.initializeApp(firebaseConfig);
const app_1 = (0, tslib_1.__importDefault)(require("./app"));
exports.api = functions.https.onRequest(app_1.default);
//# sourceMappingURL=index.js.map