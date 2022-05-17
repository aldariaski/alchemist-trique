import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as admin from "firebase-admin"
import * as functions from "firebase-functions"
import { FirestoreCollections } from "../constants/firestore.collections";
import { IAuth } from "../definitions"
import { INotification } from "@definitions/notification";

const NotificationService = {
    registerFCMToken: async (
        token: string,
        user: IAuth.IUserInformationData,
    ) => {
        try {
            await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(user.uid).update({
                    fcmToken: token,
                })
        } catch (e) {
            console.log(e)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Requests", true);
        }
    },
    getMyNotification: async (
        user: IAuth.IUserInformationData,
    ) => {
        try {
            const list: Array<INotification.INotificationInformation> = [];
            const ref = admin.firestore()
                .collection(FirestoreCollections.NOTIFICATIONS)
                .where("uid", "==", user.uid)
                .orderBy('createdAt', 'desc');
            const snapshot = await ref.get();
            if (snapshot.empty) return list
            snapshot.forEach(doc => {
                list.push(doc.data() as INotification.INotificationInformation);
            });
            return list
        } catch (e) {
            functions.logger.error(e)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    getAllNotification: async () => {
        try {
            const list: Array<any> = [];
            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.NOTIFICATIONS)
                .limit(100)
                .get();
            if (snapshot.empty) return list;
            snapshot.docs.forEach((e) => {
                list.push(e);
            });
            return list;
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

}

export { NotificationService }
