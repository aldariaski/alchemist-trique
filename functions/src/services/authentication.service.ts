import axios from "axios";
import httpStatus from "http-status";
import { ApiError } from "../commons";
import config from "../config/config";
import { IAuthController } from "../definitions";
import { db } from "../utils/db";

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

    pasignUp: async(
        data: IAuthController.IPostPASignUpRequest) => {
        try {
            await axiosInstance.post(
                `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${
                    config.FIREBASE_SERVICE_API_KEY}`,
                {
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

            await db.users.add({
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
        } catch (error) {
            console.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }}
}

export { AuthenticationService }