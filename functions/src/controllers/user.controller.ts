
import { IAuth } from "../definitions";
import { NextFunction, Request, Response } from "express";

const UserController = {
  getDetailUser: async (
    _req: Request<IAuth.IToken, null, null>,
    _res: Response,
    _next: NextFunction,
  ) => {
      
    
  },
}

export { UserController }