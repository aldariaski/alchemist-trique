import axios, { AxiosResponse } from "axios";
import httpStatus from "http-status";
import { ApiError } from "../commons";
import config from "../config/config";
import { IAuthController } from "../definitions";
import { FirestoreCollections } from "@server/constants/firestore.collections";
import * as admin from "firebase-admin";
import { ErrorMessages } from "@server/constants/error.messages";

const axiosInstance = axios.create({
    headers: {
        "Content-Type": "Application/json"
    }
})

const AuthenticationService = {
    signUp: async(
        data: IAuthController.IPostSignUpRequest) => {
        try {
            await axiosInstance.post(
                `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${
                    config.FIREBASE_SERVICE_API_KEY}`,
                    {
                        email: data.email,
                        password: data.password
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
        } catch (error) {
            console.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }},
        signIn: async(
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
                        "Content-Type": "application/json"},
                            
                    }
                ).catch(function(error) {
                    console.log(error.response.data)
                    const errorResData : any = error.response.data
                    const errorId = errorResData.error.message;
                    if (errorId === "EMAIL_NOT_FOUND") {
                        throw new Error(ErrorMessages.EMAIL_NOT_FOUND);
                    } else if (errorId === "INVALID_PASSWORD") {
                        throw new Error(ErrorMessages.PASSWORD_NOT_VALID);
                    } else{
                        throw new Error(ErrorMessages.LOGIN_ERROR);
                    }
                }).then(function(result) {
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
            }}
}

export { AuthenticationService }