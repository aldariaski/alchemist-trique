import axios from "axios";
import httpStatus from "http-status";
import { NextFunction, Request, Response } from "express";
import { Http } from "../commons";
import * as functions from "firebase-functions"

// eslint-disable-next-line no-unused-vars
const errorHandler = (err: any, _req: Request, res: Response, next: NextFunction): void => {
  let { statusCode = 500, message } = err;
  const { isOperational = false } = err;
  if (!isOperational) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = httpStatus[httpStatus.INTERNAL_SERVER_ERROR];
  } else {
    if (axios.isAxiosError(err) && typeof err.response !== "undefined") {
      statusCode = err.response?.status;
      message = err.response?.data?.meta?.message ?? "failed";
    }
  }

  functions.logger.log(err);

  res.status(statusCode).send(Http.response(false, message));
  next()
};

export { errorHandler };