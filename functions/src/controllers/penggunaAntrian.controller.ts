import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { Http } from "../commons/http";
import { IPenggunaAntrian } from "../definitions"

const PenggunaAntrianController ={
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
}
export{PenggunaAntrianController}