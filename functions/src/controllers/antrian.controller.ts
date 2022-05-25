import { IAuth, IAntrianController, IGeneral } from "../definitions";
import { Request, Response, NextFunction } from "express";
import { AntrianService } from "../services/antrian.service";
import httpStatus from "http-status";
import { Http } from "../commons/http";

const AntrianController = {
    createAntrian: async (
        req: Request<IAuth.IToken, null, IAntrianController.ICreateAntrianRequest>,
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
        req: Request<IAuth.IToken, null, IAntrianController.IAmbilNomorAntrianRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const { token: user } = req.params
            await AntrianService.takeQueue(req.body, user)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully take Queue", null));
        } catch (error) {
            next(error)
        }
    },
    reportQueue: async (
        req: Request<IAuth.IToken, null, IAntrianController.IReportAntrianRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const { token: user } = req.params
            await AntrianService.reportQueue(req.body, user)
            res.status(httpStatus.CREATED).json(Http.response(true, "Successfully report Queue", null));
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

    getMyTodayQueue: async (
        req: Request<IAuth.IToken, null, null>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const { token: user } = req.params
            const queues = await AntrianService.getMyTodayQueue(
                user,
            )
            res.status(httpStatus.OK).json(Http.response(true, "Successfully get today queue", queues));
        } catch (error) {
            next(error)
        }
    },
    
    nextQueue: async (
        req: Request<IAuth.IToken, null, IAntrianController.INextQueueRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const queues = await AntrianService.nextQueue(
                req.body
            )
            res.status(httpStatus.OK).json(Http.response(true, "Successfully next ticket", queues));
        } catch (error) {
            next(error)
        }
    },

    cancelQueue: async (
        req: Request<IAuth.IToken, null, IAntrianController.IDeleteTicketRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const queues = await AntrianService.cancelQueue(
                req.body,
                req.params.token,
            )
            res.status(httpStatus.OK).json(Http.response(true, "Successfully cancel queue ticket", queues));
        } catch (error) {
            next(error)
        }
    },

    notifyUser: async (
        req: Request<IAuth.IToken, null, IAntrianController.INotifyUserRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const queues = await AntrianService.notifyUser(
                req.body,
            )
            res.status(httpStatus.OK).json(Http.response(true, "Successfully Notify User", queues));
        } catch (error) {
            next(error)
        }
    },
    myQueue: async (
        req: Request<IAuth.IToken, null, null, IGeneral.ISearchParamRequest>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const queues = await AntrianService.myQueue(
                req.params.token,
                req.query,
            )
            res.status(httpStatus.OK).json(Http.response(true, "Successfully get queues", queues));
        } catch (error) {
            next(error)
        }
    },
}

export { AntrianController }
