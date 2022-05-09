import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { Http } from "../commons/http";
import { IPenggunaAntrian } from "../definitions"
import { PenggunaAntrianService } from "../services/penggunaAntrian.service"

const PenggunaAntrianController ={
    finduser: async (
        req: Request<null, null, IPenggunaAntrian.IFindUser>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const url = await PenggunaAntrianService.findUser(req.body)
            res.status(httpStatus.OK).json(Http.response(true, "Successfully Found", url));
        } catch (error) {
            next(error)
        }},
}
export{ PenggunaAntrianController }