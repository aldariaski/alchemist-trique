import axios from "axios";
import httpStatus from "http-status";
import { ApiError } from "../commons";
import config from "../config/config";
import { IAuthController } from "../definitions";
import { db } from "../utils/db";
import fetch from "node-fetch";

const axiosInstance = axios.create({
    headers: {
        "Content-Type": "Application/json"
    }
})
const functions = require("firebase-functions")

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
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json'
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
                let message = 'Something went wrong!';
                if (errorId === 'EMAIL_NOT_FOUND') {
                    message = 'This email could not be found!';
                } else if (errorId === 'INVALID_PASSWORD') {
                    message = 'This password is not valid!';
                }
                throw new Error(message);
            }

            const resData = await response.json();
            functions.logger.log(resData);
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }}
}

export { AuthenticationService }