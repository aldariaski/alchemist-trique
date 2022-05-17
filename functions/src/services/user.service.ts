import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "../constants/firestore.collections";
import { IUser, IUserController } from "../definitions"

const UserService = {
    getDetailUser: async (
        uid: string) => {
        try {
            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(uid).get();
            if (!snapshot.exists) return null;
            return snapshot.data() as IUser.IUserInformation
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    updateProfile: async (
        uid: string,
        data: IUserController.IPutUserRequest,
    ) => {
        try {

            await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(uid).update(data);
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    blockUser: async (
        uid: string,
    ) => {
        try {

            await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(uid).update({
                    isBlocked: true,
                });
            await admin.auth().updateUser(uid, {
                disabled: true,
            })
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    verifyUser: async (
        uid: string,
    ) => {
        try {
            await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(uid).update({
                    isVerified: true,
                });
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
}

export { UserService }
