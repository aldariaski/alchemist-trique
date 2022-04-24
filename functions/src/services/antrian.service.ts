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
        user: IAuth.IUserInformationData) => {
        try {
            const date = getCurrentUnixDate()
            let queueNumber = 1

            const validateSnapshot = await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.queueId).collection(date.toString()).
                where("takenBy.uid", "==", user.uid).limit(1).get()

            if (!validateSnapshot.empty) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Kamu sedang dalam antrian ini", true)
            }

            const snapshot = await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.queueId).collection(date.toString()).
                orderBy("queueNumber", "desc").limit(1).get()

            if (!snapshot.empty) {
                queueNumber = snapshot.docs[0]?.data()?.queueNumber || 1
            }

            const map: IAntrian.IAntrianTiket = {
                takenBy: user,
                createdAt: getCurrentUnixTimestamp(),
                queueDate: date,
                deletedAt: null,
                queueNumber: queueNumber,
                queueId: data.queueId,
                status: "WAITING"
            }

            await admin.firestore().collection(FirestoreCollections.QUEUES).
                doc(data.queueId).collection(date.toString()).add(map)

        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) {
                throw error
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    getAllQueue: async () => {
        try {
            const list: Array<any> = []
            const snapshot = await admin.firestore().collection(FirestoreCollections.QUEUES).limit(10).get();
            if (snapshot.empty) return list
            snapshot.docs.forEach((e) => {
                const record = e.data();
                record.queueId = e.id;
                list.push(record)
            })
            return list
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) {
                throw error
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },


    detailQueueToday: async (
        user: IAuth.IUserInformationData,
        queueId: string,
    ) => {
        try {
            
            let queueNumber = 1
            const date = getCurrentUnixDate()
            const queueRef = admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(queueId);
            const ref = queueRef.collection(date.toString());

            
            const queueSnapshot = await queueRef.get();
            if (!queueSnapshot.exists) throw new ApiError(httpStatus.NOT_FOUND, "Not Found", true);

            const currentNumberSnapshot = await ref.where("status", "==", "WAITING").orderBy("queueNumber", "asc").limit(1).get();
            
            if (!currentNumberSnapshot.empty) {
                queueNumber = currentNumberSnapshot.docs[0]?.data()?.queueNumber || 1
            }
            const myTicketSnapshot = await ref.where("takenBy.uid", "==", user.uid).limit(1).get();
            const hasTaken = !myTicketSnapshot.empty;
            const queueData = queueSnapshot.data() as IAntrian.IAntrianListInformation;
            let myTicketData: IAntrian.IAntrianTiket | null;
            if (hasTaken) {
                myTicketData = myTicketSnapshot.docs[0].data() as IAntrian.IAntrianTiket
            }

            const map: IAntrian.IAntrialDetailInformation = {
                queueId: queueSnapshot.id,
                name: queueData.name,
                description: queueData.description,
                loket: queueData.loket,
                schedule: queueData.schedule,
                createdBy: queueData.createdBy,
                createdAt: queueData.createdAt,
                deletedAt: queueData.deletedAt,
                hasTaken: hasTaken,
                currentNumber: queueNumber,
                queueDate: myTicketData?.queueDate ?? null,
                queueNumber: myTicketData?.queueNumber ?? null,
                status: myTicketData?.status ?? null,
                estimation: "xxx Estimation"
            }
            return map;
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) {
                throw error
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
}

export { AntrianService }
