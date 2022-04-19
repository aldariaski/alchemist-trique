import { IAntrian, IAntrianController } from "@definitions/antrian"
import { IAuth } from "@definitions/auth"
import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";
import { getCurrentUnixDate, getCurrentUnixTimestamp } from ".././utils/datetime";

const AntrianService = {
    createAntrian: async (
        data: IAntrianController.ICreateAntrianController,
        user: IAuth.IUserInformationData) => {
        try {
            const map: IAntrian.IAntrianInformation = {
                name: data.name,
                description: data.description,
                loket: data.loket,
                jadwal: data.jadwal,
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
        user: IAuth.IUserInformationData) => {
        try {
            const date = getCurrentUnixDate()
            let queueNumber = 1

            const validateSnapshot = await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.antrianId).collection(date.toString()).
                where("takenBy.uid", "==", user.uid).limit(1).get()

            if(!validateSnapshot.empty) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Kamu sedang dalam antrian ini", true)
            }

            const snapshot = await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.antrianId).collection(date.toString()).
                orderBy("queueNumber", "desc").limit(1).get()

            if(!snapshot.empty) {
                queueNumber = snapshot.docs[0]?.data()?.queueNumber||1
            }

            const map: IAntrian.IAntrianTiket = {
                takenBy: user,
                createdAt: getCurrentUnixTimestamp(),
                queueDate: date,
                deletedAt: null,
                queueNumber: queueNumber,
                antrianId: data.antrianId,
                status: "WAITING"
            }

            await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.antrianId).collection(date.toString()).add(map)

        } catch (error) {
            functions.logger.log(error)
            if(error instanceof ApiError) {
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
            return snapshot.data() as IAntrian.IAntrianInformation
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }
}

export { AntrianService }
