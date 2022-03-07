import { IAuth } from "@definitions/auth";
import { IGeneral } from "@definitions/general";
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { ApiError, Http } from "../commons";
import { LocationService } from "../services/location.service";

const LocationController = {
  getProvinces: async (
    _req: Request<null, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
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
      if (result.length === 0) throw new ApiError(httpStatus.NOT_FOUND, "Not Found", true)
      res.status(httpStatus.OK).json(Http.response(true, "Successfully get province", result[0]));
    } catch (e) {
      console.log(e);
      next(e);
    }
  },
  getCities: async (
    _req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {

      const result = await LocationService.getCities();
      res.status(httpStatus.OK).json(Http.response(true, "Successfully get cities", result));
    } catch (e) {
      console.log(e);
      next(e);
    }
  },
  getCityById: async (
    req: Request<IAuth.IToken, null, null>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const result = await LocationService.getCityById(req.params.pathId);
      if (result.length === 0) throw new ApiError(httpStatus.NOT_FOUND, "Not Found", true);
      res.status(httpStatus.OK).json(Http.response(true, "Successfully get city", result[0]));
    } catch (e) {
      console.log(e);
      next(e);
    }
  },
}

export { LocationController }