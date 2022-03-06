import axios from "axios";
import httpStatus from "http-status";
import { ApiError } from "../commons";
import config from "../config/config";
import { IAuthController } from "../definitions";
import { db } from "../utils/db";
import fetch from "node-fetch";
import functions from "firebase-functions";
import { ErrorMessages } from "../constants/error.messages";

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

            await db.users.add({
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
            const response = await fetch(
            `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${
                config.FIREBASE_SERVICE_API_KEY}`,
                {
                    method: "POST",
                    headers: {
                    "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                    email: data.email,
                    password: data.password,
                    returnSecureToken: true
                    })
                }
            );

            if (!response.ok) {
                const errorResData = await response.json();
                const errorId = errorResData.error.message;
                if (errorId === "EMAIL_NOT_FOUND") {
                    throw new Error(ErrorMessages.EMAIL_NOT_FOUND);
                } else if (errorId === "INVALID_PASSWORD") {
                    throw new Error(ErrorMessages.PASSWORD_NOT_VALID);
                } else{
                    throw new Error(ErrorMessages.LOGIN_ERROR);
                }
            }

            const resData = await response.json();
            functions.logger.log(resData);
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }}
}

export { AuthenticationService }