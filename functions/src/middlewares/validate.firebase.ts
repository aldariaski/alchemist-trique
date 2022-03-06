import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { IAuth } from "../definitions/auth";

import { Request, Response, NextFunction } from "express";
import { ErrorMessages } from "../constants/error.messages";
import { ErrorCodes } from "../constants/error.codes";
import httpStatus from "http-status";

const validateFirebaseIdToken = async (
    req: Request<IAuth.IToken>,
    res: Response, 
    next: NextFunction,
    ) => {
      console.log(req.path);
      if (req.path.startsWith("/v1/authentication")) {
        return next();
      }
      // if (req.path.startsWith("/v1/location")) {
      //   return next();
      // }
      functions.logger.log("Check if request is authorized with Firebase ID token");

      const authorization = req.headers.authorization
      if ((!authorization || !authorization.startsWith("Bearer "))) {
      functions.logger.error(
        "No Firebase IDD token was passed as a Bearer token in the Authorization header.",
        "Make sure you authorize your request by providing the following HTTP header:",
        "Authorization: Bearer <Firebase ID Token>",
      );
      res.status(httpStatus.UNAUTHORIZED).json({
        error: ErrorMessages.UNAUTHORIZED, 
        code: ErrorCodes.UNAUTHORIZED,
      });

      return;
    }
  
    let idToken: string;
    if (authorization && authorization.startsWith("Bearer ")) {
      functions.logger.log("Found 'Authorization' header");
      // Read the ID Token from the Authorization header.
      idToken = authorization.split("Bearer ")[1];
    } else {
      // No cookie
      res.status(httpStatus.UNAUTHORIZED).json({
        error: ErrorMessages.UNAUTHORIZED, 
        code: ErrorCodes.INVALID_ID_TOKEN,
      });
      return;
    }
  
    try {
      const decodedIdToken = await admin.auth().verifyIdToken(idToken);
      functions.logger.log("ID Token correctly decoded", decodedIdToken);
      const user = await admin.auth().getUser(decodedIdToken.uid);
      
      req.params.token = {
        uid: decodedIdToken.uid,
        displayName: user.displayName,
        email: decodedIdToken.email,
      };

      next();
    } catch (error) {
      functions.logger.error(ErrorMessages.ID_TOKEN_VERIFY_ERROR, error);
      
      res.status(httpStatus.UNAUTHORIZED).json({
        error: ErrorMessages.ID_TOKEN_VERIFY_ERROR, 
        code: ErrorCodes.ID_TOKEN_VERIFY_ERROR,
      });
      return;
    }
  };

export default validateFirebaseIdToken