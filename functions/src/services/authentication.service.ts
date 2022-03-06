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
            await data
            return
        }
        catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }
}

export { AuthenticationService }