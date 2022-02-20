import dotenv from "dotenv";
dotenv.config()

export default {
    PROJECT_ID: process.env.GCP_PROJECT,
    DEV_PROJECT_ID: "trique-development",
    STG_PROJECT_ID: "trique-staging",
    PROD_PROJECT_ID: "trique-production",
    FIREBASE_SERVICE_API_KEY: process.env.FIREBASE_SERVICE_API_KEY,
    LOCAL_STORAGE_BUCKET: process.env.LOCAL_STORAGE_BUCKET,
}