import { IAntrianController } from "../definitions/antrian";
import { Request, Response, NextFunction } from "express";
import { AntrianService } from "../services/antrian.service";
import httpStatus from "http-status";
import { Http } from "../commons/http";

const AntrianController = {
    createAntrian: async (
        req: Request<null, null, IAntrianController.ICreateAntrian>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            await AntrianService.createAntrian(req.body)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully created Antrian", null));
        } catch (error) {
            next(error)
        }
    }
}

export { AntrianController }
