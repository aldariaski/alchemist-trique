import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { Http } from "../commons/http";
import { IPenggunaAntrian } from "../definitions"
import { PenggunaAntrianService } from "../services/penggunaAntrian.service"

const PenggunaAntrianController ={
    finduser: async (
        req: Request<null, null, IPenggunaAntrian.IUserFind>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            await PenggunaAntrianService.Finduser(req.body)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully Found", null));
        } catch (error) {
            next(error)
        }},
}
export{ PenggunaAntrianController }