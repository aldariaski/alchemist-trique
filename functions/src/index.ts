import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import config from "./config/config";

const projectId = process.env.GCLOUD_PROJECT
functions.logger.log("projectId", projectId)
const isDevelopment = projectId === config.DEV_PROJECT_ID;
const isStaging = projectId === config.STG_PROJECT_ID;
const isProduction = projectId === config.PROD_PROJECT_ID;

// eslint-disable-next-line @typescript-eslint/no-var-requires
const serviceAccount = require("../service.json");
let firebaseConfig: any;
if (isDevelopment) {
    firebaseConfig = functions.config().firebase;
    firebaseConfig = {
        credential: admin.credential.cert(serviceAccount),
        storageBucket: "gs://trique-development.appspot.com",
    }
} else if (isStaging) {
    firebaseConfig = functions.config().firebase;
} else if (isProduction) {
    firebaseConfig = functions.config().firebase;
} else {
    firebaseConfig = {
        credential: admin.credential.cert(serviceAccount),
        storageBucket: config.LOCAL_STORAGE_BUCKET,
    }
}

admin.initializeApp(firebaseConfig);

import app from "./app";
// import { FirestoreCollections } from "./constants/firestore.collections";
exports.api = functions.https.onRequest(app)
// exports.usersTrigger = functions.firestore
//     .document("users/{userId}")
//     .onCreate(() => {
//         admin.firestore().collection(FirestoreCollections.COUNTERS).doc("users").update({
//             total: admin.firestore.FieldValue.increment(1)
//         })
//     });
