import httpStatus from "http-status";
import { ApiError } from "../commons";
import { IAuthController } from "../definitions";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "@server/constants/firestore.collections";

const AuthenticationService = {
    signUp: async(
        data: IAuthController.IPostSignUpRequest) => {
        try {
            functions.logger.log("testing logger")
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
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }}
}

export { AuthenticationService }