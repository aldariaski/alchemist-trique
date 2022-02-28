import axios from "axios";
import httpStatus from "http-status";
import { ApiError } from "../commons";
import config from "../config/config";
import { IAuthController } from "../definitions";
import { db } from "../utils/db";
import * as admin from "firebase-admin"

const axiosInstance = axios.create({
    headers: {
        "Content-Type": "Application/json"
    }
})

const AuthenticationService = {
    signUp: async(
        data: IAuthController.IPostSignUpRequest) => {
        try {
            admin.auth().createUser({
                email: "email",
                password: "password",
                emailVerified: false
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
        }}
}

export { AuthenticationService }