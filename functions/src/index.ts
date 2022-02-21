import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import express, { Application } from "express";
import config from "./config/config";
import helmet from "helmet";
import cors from "cors";
import xss from "xss-clean";
import compression from "compression";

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

const app: Application = express();

// secure request headers
app.use(helmet());

// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// sanitize request data,
app.use(xss());

// gzip compression
app.use(compression());

// enable cors
app.use(cors({origin: true}))

// root
app.get("/", (_, res) => {
    res.send(`Welcome to Trique Zeus Service (${isDevelopment ? "Development" : isStaging ? "Staging" : isProduction ? "Production" : "Local"} playground)`);
});

exports.api = functions.https.onRequest(app)
