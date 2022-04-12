
import { IAuth } from "../definitions";
import { NextFunction, Request, Response } from "express";

const UserController = {
  getDetailUser: async (
    req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {

    
  },
}

export { UserController }