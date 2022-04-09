import { IAntrianController } from "../definitions/antrian";
import { Request, Response, NextFunction } from "express";
import { AntrianService } from "../services/antrian.service";
import httpStatus from "http-status";
import { Http } from "../commons/http";
import { IAuth } from "@definitions/auth";

const AntrianController = {
    createAntrian: async (
        req: Request<IAuth.IToken, null, IAntrianController.ICreateAntrianController>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const { token: user } = req.params
            await AntrianService.createAntrian(req.body, user)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully created Antrian", null));
        } catch (error) {
            next(error)
        }
    },

    ambilNomorAntrian: async (
        req: Request<IAuth.IToken, null, IAntrianController.IAmbilNomorAntrianController>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            // TODO: Untuk model, nanti akan didiskusikan lagi.
            const { token: user } = req.params
            await AntrianService.ambilNomorAntrian(req.body, user)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully ambil nomor Antrian", null));
        } catch (error) {
            next(error)
        }
    }
}

export { AntrianController }
