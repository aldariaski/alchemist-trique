import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { Http } from "../commons/http";
import { IAuth, IAuthController } from "../definitions";
import { AuthenticationService } from "../services/authentication.service";

const AuthenticationController = {
    signUp: async (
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
        req: Request<IAuth.IToken, null, null>, 
        res: Response,
        next: NextFunction
        ) => {
            try {
                await AuthenticationService.logout(req.params)
                res.status(httpStatus.OK).json(Http.response(true, "Successfully logout", null));
            }
            catch(error) {
                next(error)
            }
    },

    pasignUp: async(
        req: Request<null, null, IAuthController.IPostPASignUpRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            await AuthenticationService.pasignUp(req.body)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully sign up", null));
        } catch (error) {
            console.log(error)
            next(error)
        }},
    forgotPassword: async (
        req: Request<null, null, IAuthController.IPostForgotPasswordRequest>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const url = await AuthenticationService.forgotPassword(req.body)
            res.status(httpStatus.OK).json(Http.response(true, "Successfully send reset password link", url));
        } catch (error) {
            next(error)
        }
    },
    signIn: async (
        req: Request<null, null, IAuthController.IPostSignInRequest>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            await AuthenticationService.signIn(req.body)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully sign in", null));
        } catch (error) {
            next(error)
        }},
    changePassword: async (
        req: Request<IAuth.IToken, null, IAuthController.IPostChangePasswordRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            await AuthenticationService.changePassword(req.body,req.params)
            res.status(httpStatus.OK).json(Http.response(true, "Successfully change password", null));
        } catch (error) {
            next(error)
        }
    },
    PAbyName: async (
        req: Request<null, null, IAuthController.IPostPAbyNameRequest>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const url = await AuthenticationService.PembukaAntrianByName(req.body)
            res.status(httpStatus.OK).json(Http.response(true, "Successfully send reset password link", url));
        } catch (error) {
            next(error)
        }
    },
}

export { AuthenticationController }