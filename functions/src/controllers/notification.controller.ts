import { NextFunction, Request, Response } from "express"
import httpStatus from "http-status"
import { Http } from "../commons"
import { IAuth } from "../definitions"
import { INotificationController } from "../definitions/notification"
import { NotificationService } from "../services/notification.service"

const NotificationController = {
    registerFCMToken: async (
        req: Request<IAuth.IToken, null, null, INotificationController.IPostFCMTokenRequest>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const { token: user } = req.params
            await NotificationService.registerFCMToken(req.query.token!, user)
            res.status(httpStatus.OK).json(Http.response(true, 'Successfully register token', null))
        } catch (e) {
            console.log(e)
            next(e)
        }
    },
    getMyNotification: async (
        req: Request<IAuth.IToken, null, null>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const { token: user } = req.params
            const result = await NotificationService.getMyNotification(user)
            res.status(httpStatus.OK).json(Http.response(true, 'Successfully get notification', result))
        } catch (e) {
            console.log(e)
            next(e)
        }
    },
}

export { NotificationController }
