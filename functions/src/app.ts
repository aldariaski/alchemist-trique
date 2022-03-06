import express, { Application } from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import xss from "xss-clean";
import compression from "compression";
import { validateFirebaseIdToken } from "./middleware/validate.firebase";
import v1Routes from "./routes/v1";
import { ApiError } from "./commons";
import httpStatus from "http-status";
import { errorHandler } from "./middleware/error";
import config from "./config/config";

const projectId = process.env.GCLOUD_PROJECT
const isDevelopment = projectId === config.DEV_PROJECT_ID;
const isStaging = projectId === config.STG_PROJECT_ID;
const isProduction = projectId === config.PROD_PROJECT_ID;

// load envs, should be at the very beginning of program
dotenv.config();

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

// validate id token
app.use(validateFirebaseIdToken);

// v1 api routes
app.use("/v1", v1Routes);

// send back a 404 error for any unknown api request
app.use((_req, _res, next) => {
    next(new ApiError(httpStatus.NOT_FOUND, "Not found", true));
  });
  
// handle error
app.use(errorHandler);

export default app;