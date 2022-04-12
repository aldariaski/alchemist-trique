
import { IAuth } from "../definitions";
import { UserService } from "../services/user.service";
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { Http } from "../commons";

const UserController = {
  getDetailUser: async (
    req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
      try {
        const result = await UserService.getDetailUser(req.params.pathId);
        res.status(httpStatus.OK).json(Http.response(true,
          "Successfully get user",
          result));

      } catch (e) {
        next(e)
      }
    
  },
}

export { UserController }