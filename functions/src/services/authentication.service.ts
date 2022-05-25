import httpStatus from "http-status";
import { ApiError } from "../commons";
import { IAuth, IAuthController, IUser } from "../definitions";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "../constants/firestore.collections";
import { LocationService } from "./location.service";
import axios, { AxiosResponse } from "axios";
import { ErrorMessages } from "../constants/error.messages";
import config from "../config/config";
// import { uploadFile } from "../utils/firebase.storage.uploader";

const axiosInstance = axios.create({
    headers: {
        "Content-Type": "Application/json"
    }
})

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

            const user = await admin.auth().createUser({
                email: data.email,
                password: data.password,
                emailVerified: false
            }).catch((error) => {
                console.log(error);
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
            })

            await admin.firestore().collection(FirestoreCollections.USERS).doc(user.uid).set({
                name: data.name,
                email: data.email,
                password: data.password,
                phoneNumber: data.phoneNumber,
                province: data.province,
                city: data.city
            })
            return
        } catch (error) {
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
    },
    signIn: async (
        data: IAuthController.IPostSignInRequest) => {
        try {
            let response: AxiosResponse
            const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${config.FIREBASE_SERVICE_API_KEY}`
            await axiosInstance.post(
                url,
                JSON.stringify({
                    email: data.email,
                    password: data.password,
                    returnSecureToken: true
                }),
                {
                    headers: {
                        "Content-Type": "application/json"
                    },

                }
            ).catch(function (error) {
                console.log(error.response.data)
                const errorResData: any = error.response.data
                const errorId = errorResData.error.message;
                if (errorId === "EMAIL_NOT_FOUND" || errorId === "INVALID_PASSWORD") {
                    throw new Error(ErrorMessages.LOGIN_FAILED);
                }  else {
                    throw new Error(ErrorMessages.LOGIN_ERROR);
                }
            }).then(function (result) {
                result
                console.log(result.data)
                response = result.data;
            });
            return response
        } catch (error) {
            if (error instanceof (Error)) {
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    pasignUp: async (
        data: IAuthController.IPostPASignUpRequest,
        ) => {
        try {
            const city = await LocationService.getCityById(data.cityCode);
            if (city.length === 0) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Cant find with that cityCode", true);
            }

            const province = await LocationService.getProvinceById(data.provinceCode);
            if (province.length === 0) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Cant find with that provinceCode", true);
            }
        
            const user = await admin.auth().createUser({
                email: data.companyEmail,
                password: data.password,
                emailVerified: false
            }).catch((error) => {
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
            })

            
            // const image = await uploadFile(picture, `company_${user.uid}`, "companies/");


            const map: IUser.IPAUserInformation = {
                companyName: data.companyName,
                companyEmail: data.companyEmail,
                password: data.password,
                companyLogo: null,
                phoneNumber: data.phoneNumber,
                province: data.province,
                city: data.city,
                provinceCode: data.provinceCode,
                cityCode: data.cityCode,
                documentType: data.documentType,
                documentNumber: data.documentNumber,
                npwp: data.npwp,
                perName: data.perName,
                perEmail: data.perEmail,
                perPhoneNumber: data.perPhoneNumber,
            }
        
            await admin.firestore().collection(FirestoreCollections.PAUSERS).doc(user.uid).set(map)
            return
        }
        catch (error) {
            console.log("errors",error);
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    logout: async (
        data: IAuth.IToken) => {
        try {
            await admin.auth().revokeRefreshTokens(data.token.uid)
        }
        catch(error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    verify: async (
        data: IAuthController.IVerify, uid: IAuth.IToken) => {
        try {
            throw new ApiError(httpStatus.CREATED, "A", true)
            console.log("BAAAA")
            await admin.auth().updateUser(uid.token.uid,{
                emailVerified: true
            }).catch((error) => {
                throw new ApiError(httpStatus.CREATED, error.message, true)
            })
            return
        } catch (error) {
            console.log("AAAA")
            functions.logger.log(data.email)
            functions.logger.log(error)
            throw new ApiError(httpStatus.CREATED, "Bad Request", true)
        }
        },
    changePassword: async (
        data: IAuthController.IPostChangePasswordRequest, uid: IAuth.IToken) => {
        try {
            await admin.auth().updateUser(uid.token.uid,{
                password: data.newPassword
            }).catch((error) => {
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
            })
            return
        } catch (error) {
            console.log(error);
            functions.logger.log(error)
            if (error instanceof ApiError) {
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }
}

export { AuthenticationService }
