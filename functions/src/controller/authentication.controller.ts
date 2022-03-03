import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { Http } from "../commons/http";
import { IAuthController } from "../definitions";
import { AuthenticationService } from "../services/authentication.service";
import functions from "firebase-functions";

const AuthenticationController = {
    signUp: async(
        req: Request<null, null, IAuthController.IPostSignUpRequest>, 
        res: Response,
        next: NextFunction
        ) => {
            try {
                await AuthenticationService.signUp(req.body)
                res.status(httpStatus.CREATED).json(Http.response(true, "Successfully sign up", null));
        } catch (error) {
            functions.logger.log(error)
            next(error)
        }}
    /*
    function signUps(
        const req: Request<null, null, IAuthController.IPostSignUpRequest>, 
        const res: Response,
        const next: NextFunction
    ): void {
        try {
            await AuthenticationService.signUp(req.body)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully sign up", null));
        } catch (error) {
            functions.logger.log(error)
            next(error)
        }
    }
    */
}

export { AuthenticationController }