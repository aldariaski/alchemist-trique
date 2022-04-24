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
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully created Queue", null));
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
            const { token: user } = req.params
            await AntrianService.ambilNomorAntrian(req.body, user)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully take Queue", null));
        } catch (error) {
            next(error)
        }
    },

    
    getAllQueue: async (
        _req: Request<IAuth.IToken, null, null>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const queues = await AntrianService.getAllQueue()
            res.status(httpStatus.OK).json(Http.response(true, "Successfully get all queue", queues));
        } catch (error) {
            next(error)
        }
    },
    detailQueueToday: async (
        req: Request<IAuth.IToken, null, null>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const { token: user } = req.params
            const queues = await AntrianService.detailQueueToday(
                user,
                req.params.pathId,
            )
            res.status(httpStatus.OK).json(Http.response(true, "Successfully get detail queue", queues));
        } catch (error) {
            next(error)
        }
    },
}

export { AntrianController }
