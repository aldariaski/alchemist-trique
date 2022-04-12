import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "../constants/firestore.collections";
import { IUser } from "../definitions"

const UserService = {
    getDetailUser: async (
        uid: string) => {
        try {
            const ref = admin.firestore().collection(FirestoreCollections.USERS).doc(uid);
        
            const snapshot = await ref.get()
            if (!snapshot.exists) return null;
            return snapshot.data() as IUser.IUserInformation
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

}

export { UserService }
