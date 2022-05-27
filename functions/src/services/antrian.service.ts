import { IAntrian, IAntrianController } from "../definitions"
import { IAuth } from "../definitions"
import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";
import { getCurrentUnixTimestamp, getCurrentUnixMonth } from ".././utils/datetime";

const AntrianService = {
    createAntrian: async (
        data: IAntrianController.ICreateAntrianController,
        user: IAuth.IUserInformationData,
    ) => {
        try {
            const map: IAntrian.IAntrianListInformation = {
                name: data.name,
                description: data.description,
                loket: data.loket,
                schedule: data.schedule,
                createdAt: getCurrentUnixTimestamp(),
                createdBy: user,
                deletedAt: null
            }
            await admin.firestore().collection(FirestoreCollections.QUEUES).add(map)
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    ambilNomorAntrian: async (
        data: IAntrianController.IAmbilNomorAntrianController,
        user: IAuth.IUserInformationData,
    ) => {
        try {
            const month = getCurrentUnixMonth()
            let queueNumber = 1
            const validateSnapshot = await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.queueId).collection(month.toString()).
                where("takenBy.uid", "==", user.uid).limit(1).get()

            if (!validateSnapshot.empty) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Kamu sedang dalam antrian ini", true)
            }

            const snapshot = await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.queueId).collection(month.toString()).
                orderBy("queueNumber", "desc").limit(1).get()

            if (!snapshot.empty) {
                queueNumber = snapshot.docs[0]?.data()?.queueNumber || 1
            }

            const map: IAntrian.IAntrianTiket = {
                takenBy: user,
                createdAt: getCurrentUnixTimestamp(),
                queueDate: month,
                deletedAt: null,
                queueNumber: queueNumber,
                queueId: data.queueId,
                status: "WAITING"
            }

            await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.queueId).collection(month.toString()).add(map)

        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) {
                throw error
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    getDetailAntrian: async (
        idAntrian: string) => {
        try {
            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(idAntrian).get();
            if (!snapshot.exists) return null;
            return snapshot.data() as IAntrian.IAntrianDetailInformation
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    changeAntrian: async (
        data: IAntrianController.IPostChangeAntrianRequest, idAntrian: string) => {
        try {
            const newAntrian = await admin.firestore()
            .collection(FirestoreCollections.QUEUES)
            .doc(idAntrian).update(data)
            return newAntrian
        } catch (error) {
            console.log(error);
            functions.logger.log(error)
            if (error instanceof ApiError) {
                throw new ApiError(httpStatus.BAD_REQUEST, error.message, true)
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }
}
export { AntrianService }