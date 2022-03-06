
import { IGeneral } from "@definitions/general";
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { Http } from "../commons";
import { LocationService } from "../services/location.service";

const LocationController = {
  getProvinces: async (
    req: Request<null, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      req
      const result = await LocationService.getProvinces();
      res.status(httpStatus.OK).json(Http.response(true,
        "Successfully get provinces",
        result,
        "stack"));


    } catch (e) {
      console.log(e);
      next(e);
    }
  },

  getProvinceById: async (
    req: Request<IGeneral.IPath, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await LocationService.getProvinceById(req.params.pathId);
      res.status(httpStatus.OK).json(Http.response(true, "Successfully get province", result));


    } catch (e) {
      console.log(e);
      next(e);
    }
  },
}

export { LocationController }