import httpStatus from "http-status";
import { ApiError } from "../commons";
import { IAuthController } from "../definitions";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "../constants/firestore.collections";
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

            await admin.auth().createUser({
                email: data.email,
                password: data.password,
                emailVerified: false
            }).catch((error) => {
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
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
            if (error instanceof ApiError) {
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    forgotPassword: async (
        data: IAuthController.IPostForgotPasswordRequest
    ) => {
        try {
            const url = await admin.auth().generatePasswordResetLink(data.email)
            return url;
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }
}

export { AuthenticationService }