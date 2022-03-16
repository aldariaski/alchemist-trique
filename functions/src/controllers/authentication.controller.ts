import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { Http } from "../commons/http";
import { IAuth, IAuthController } from "../definitions";
import { AuthenticationService } from "../services/authentication.service";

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
            next(error)
        }
    },

    logout: async(
        req: Request<null, null, IAuth.IToken>, 
        res: Response,
        next: NextFunction
        ) => {
            try {
                await AuthenticationService.logout(req.body)
                res.status(httpStatus.OK).json(Http.response(true, "Successfully logout", null));
            }
            catch(error) {
                next(error)
            }
    }

}

export { AuthenticationController }