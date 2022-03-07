import httpStatus from "http-status";
import { ApiError } from "../commons";
import { IAuthController } from "../definitions";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "@server/constants/firestore.collections";
import { LocationService } from "./location.service";

const AuthenticationService = {
    signUp: async (
        data: IAuthController.IPostSignUpRequest) => {
        try {
            const city = await LocationService.getCityById(data.cityCode);
            if (city.length === 0) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Cant find with that cityCode", true);
            }

            const province = await LocationService.getProvinceById(data.provinceCode);
            if (province.length === 0) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Cant find with that provinceCode", true);
            }

            admin.auth().createUser({
                email: data.email,
                password: data.password,
                emailVerified: false
            })

            await admin.firestore().collection(FirestoreCollections.USERS).add({
                name: data.name,
                email: data.email,
                password: data.password,
                phoneNumber: data.phoneNumber,
                province: data.province,
                city: data.city
            })
            return
        }
        catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)

        }},

    pasignUp: async (
        data: IAuthController.IPostPASignUpRequest) => {
        try {
            const city = await LocationService.getCityById(data.cityCode);
            if (city.length === 0) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Cant find with that cityCode", true);
            }

            const province = await LocationService.getProvinceById(data.provinceCode);
            if (province.length === 0) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Cant find with that provinceCode", true);
            }

            admin.auth().createUser({
                email: data.coemail,
                password: data.password,
                emailVerified: false
            })

            await admin.firestore().collection(FirestoreCollections.USERS).add({
                coname: data.coname,
                coemail: data.coemail,
                password: data.password,
                cophoneNumber: data.cophoneNumber,
                province: data.province,
                city: data.city,
                provinceCode: data.provinceCode,
                cityCode: data.cityCode,
                codoc: data.codoc,
                npwp: data.npwp,
                pername: data.pername,
                peremail: data.peremail,
                perNumber: data.perNumber,
            })
            return
        }
        catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)

        }
    }
}

export { AuthenticationService }