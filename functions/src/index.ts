import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import config from "./config/config";

const projectId = process.env.GCLOUD_PROJECT
functions.logger.log("projectId", projectId)
const isDevelopment = projectId === config.DEV_PROJECT_ID;
const isStaging = projectId === config.STG_PROJECT_ID;
const isProduction = projectId === config.PROD_PROJECT_ID;
let firebaseConfig: any;
if (isDevelopment) {
    firebaseConfig = functions.config().firebase;
} else if (isStaging) {
    firebaseConfig = functions.config().firebase;
} else if(isProduction) {
    firebaseConfig = functions.config().firebase;
} else {
    firebaseConfig = {
        storageBucket: config.LOCAL_STORAGE_BUCKET,
    }
}

admin.initializeApp(firebaseConfig);

import app from "./app";
exports.api = functions.https.onRequest(app)
