
import { IAuth, IGeneral, IUserController } from "../definitions";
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
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
  getDetailPAUser: async (
    req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await UserService.getDetailPAUser(req.params.pathId);
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully get user",
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
  updateProfile: async (
    req: Request<IAuth.IToken, null, IUserController.IPutUserRequest>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await UserService.updateProfile(
        req.params.token.uid,
        req.body,
      );
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully update profile user",
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
  blockUser: async (
    req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await UserService.blockUser(
        req.params.pathId,
      );
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully block user",
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
  unblockUser: async (
    req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await UserService.unblockUser(
        req.params.pathId,
      );
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully unblock user",
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
  verifyUser: async (
    req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await UserService.verifyUser(
        req.params.pathId,
      );
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully update profile user",
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
  searchUser: async (
    req: Request<IAuth.IToken, null, null,IGeneral.ISearchParamRequest>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await UserService.searchUser(req.query);
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully get users",
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
  searchpaUser: async (
    req: Request<IAuth.IToken, null, null, IGeneral.ISearchParamRequest>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await UserService.searchpaUser(req.query);
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully get users",
        result,
      ));

    } catch (e) {
      next(e)
    }
  },
}

export { UserController }