import httpStatus from "http-status";
import { ApiError } from "../commons/error";
import _ from "underscore";
import * as provinceData from "../data/province_data.json"


const LocationService = {
    getProvinces: async (
    ) => {
        try {
            const provinces = (<any>provinceData).data;
            return provinces;
        } catch (e) {
            console.log(e);
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true);
        }
    },
    getProvinceById: async (
        code: string
    ) => {
        const provinces = (<any>provinceData).data;
        const province = _.where(provinces, { Code: parseInt(code) });
        if (province.length === 0) throw new ApiError(httpStatus.NOT_FOUND, "Not Found", true);
        return province[0];

    },
}

export { LocationService }