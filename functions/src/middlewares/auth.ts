import { Request, Response, NextFunction } from "express";
import { IAuth } from "../definitions/auth";
import * as admin from "firebase-admin";
import { ErrorMessages } from "../constants/error.messages";
import httpStatus from "http-status";
import { ErrorCodes } from "../constants/error.codes";

export const appAuth =  async (
    req: Request<IAuth.IToken>,
    res: Response, 
    next: NextFunction,
    ) => {
        try {

            console.log("Decode idToken");
            const authorization = req.headers.authorization;
            const idToken = authorization?.split("Bearer ")[1];
            if (!idToken) throw Error(ErrorMessages.ID_TOKEN_VERIFY_ERROR);
            const decodedIdToken = await admin.auth().verifyIdToken(idToken, true); 
            const user = await admin.auth().getUser(decodedIdToken.uid);
            
            req.params.token = {
              uid: decodedIdToken.uid,
              displayName: user.displayName ?? decodedIdToken.email.split("@")[0],
              email: decodedIdToken.email,
            };
            return next();
        } catch (error) {
            console.log(ErrorMessages.ID_TOKEN_VERIFY_ERROR, error);
      
            res.status(httpStatus.UNAUTHORIZED).json({
              error: ErrorMessages.ID_TOKEN_VERIFY_ERROR, 
              code: ErrorCodes.ID_TOKEN_VERIFY_ERROR,
            });
            return next(error);
        }
    };
    