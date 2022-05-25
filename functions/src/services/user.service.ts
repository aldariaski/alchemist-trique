import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "../constants/firestore.collections";
import { IGeneral, IUserController } from "../definitions"

const UserService = {
    getDetailUser: async (
        uid: string) => {
        try {
            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(uid).get();
            if (!snapshot.exists) return null;
            const data = snapshot.data();
            data.uid = snapshot.id;
            return data;
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    getDetailPAUser: async (
        uid: string) => {
        try {
            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.PAUSERS)
                .doc(uid).get();
            if (!snapshot.exists) return null;
            const data = snapshot.data();
            data.uid = snapshot.id;
            return data;
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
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
            if (error instanceof ApiError) throw error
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
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    unblockUser: async (
        uid: string,
    ) => {
        try {

            await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(uid).update({
                    isBlocked: false,
                });
            await admin.auth().updateUser(uid, {
                disabled: false,
            })
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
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
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    searchUser: async (
        query: IGeneral.ISearchParamRequest,
    ) => {
        try {
            const list: any[] = [];
            const usersSnapshot = await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .get();
            usersSnapshot.docs.forEach((e) => {
                const data = e.data();
                data.uid = e.id;
                if (query.search) {
                    const search = query.search.toLowerCase()
                    if (data.name?.toLowerCase()?.includes(search) || data.email?.toLowerCase()?.includes(search)) {
                        list.push(data)
                    }
                } else {
                    list.push(data)
                }
            })
            return list;
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    searchpaUser: async (
        query: IGeneral.ISearchParamRequest,
    ) => {
        try {
            const list: any[] = [];
            const usersSnapshot = await admin.firestore()
                .collection(FirestoreCollections.PAUSERS)
                .get();
            usersSnapshot.docs.forEach((e) => {
                const data = e.data();
                data.uid = e.id;
                if (query.search) {
                    const search = query.search.toLowerCase()
                    if (data.companyName?.toLowerCase()?.includes(search) || data.companyEmail?.toLowerCase()?.includes(search)) {
                        list.push(data)
                    }
                } else {
                    list.push(data)
                }
            })
            return list;
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
}

export { UserService }
