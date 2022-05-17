import { IAntrian, IAntrianController } from "../definitions"
import { IAuth } from "../definitions"
import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";
import { getCurrentUnixTimestamp, getCurrentUnixMonth, getCurrentUnixDate } from ".././utils/datetime";
import { Messages } from "../constants/messages";

const AntrianService = {
    createAntrian: async (
        data: IAntrianController.ICreateAntrianRequest,
        user: IAuth.IUserInformationData,
    ) => {
        try {
            const map: IAntrian.IAntrianListInformation = {
                name: data.name,
                description: data.description,
                loket: data.loket,
                startSchedule: data.startSchedule,
                endSchedule: data.endSchedule,
                address: data.address,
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

    takeQueue: async (
        data: IAntrianController.IAmbilNomorAntrianRequest,
        user: IAuth.IUserInformationData,
    ) => {
        try {
            const month = getCurrentUnixMonth()
            const day = getCurrentUnixDate()
            let queueNumber = 1
            const validateSnapshot = await admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(data.queueId)
                .collection(month.toString())
                .where("takenBy.uid", "==", user.uid)
                .where("createdDay", "==", day)
                .limit(1).get()

            if (!validateSnapshot.empty) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Kamu sedang dalam antrian ini", true)
            }

            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(data.queueId)
                .collection(month.toString())
                .where("createdDay", "==", day)
                .orderBy("queueNumber", "desc")
                .limit(1).get()

            if (!snapshot.empty) {
                queueNumber = snapshot.docs[0]?.data()?.queueNumber || 0
                queueNumber++
            }

            const map: IAntrian.IAntrianTiket = {
                takenBy: user,
                createdAt: getCurrentUnixTimestamp(),
                createdDay: day,
                queueDate: month,
                deletedAt: null,
                queueNumber: queueNumber,
                queueId: data.queueId,
                status: "WAITING"
            }

            const ticketRef = admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(data.queueId)
                .collection(month.toString())

            const ticketId = ticketRef.id;

            await ticketRef.doc(ticketId).set(map);

            await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(user.uid)
                .update({
                    queues: admin.firestore.FieldValue.arrayUnion({
                        queueId: map.queueId,
                        ticketId: ticketId,
                    })
                })

        } catch (error) {
            console.log("errorrr", error)
            functions.logger.log(error)
            if (error instanceof ApiError) {
                throw error
            }
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    getAllQueue: async () => {
        try {
            const list: Array<any> = [];
            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .limit(100)
                .get();
            if (snapshot.empty) return list
            snapshot.docs.forEach((e) => {
                const record = e.data();
                record.queueId = e.id;
                list.push(record)
            })
            return list
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    detailQueueToday: async (
        user: IAuth.IUserInformationData,
        queueId: string,
    ) => {
        try {

            let queueNumber = 1;
            const month = getCurrentUnixMonth();
            const day = getCurrentUnixDate();
            const queueRef = admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(queueId);
            const ref = queueRef.collection(month.toString());


            const queueSnapshot = await queueRef.get();
            if (!queueSnapshot.exists) throw new ApiError(httpStatus.NOT_FOUND, "Not Found", true);

            const currentNumberSnapshot = await ref
                .where("status", "==", "WAITING")
                .where("createdDay", "==", day)
                .orderBy("queueNumber", "asc").limit(1).get();

            if (!currentNumberSnapshot.empty) {
                queueNumber = currentNumberSnapshot.docs[0]?.data()?.queueNumber || 1
            }
            const myTicketSnapshot = await ref
                .where("takenBy.uid", "==", user.uid)
                .where("createdDay", "==", day)
                .limit(1).get();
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
                startSchedule: queueData.startSchedule,
                endSchedule: queueData.endSchedule,
                createdBy: queueData.createdBy,
                createdAt: queueData.createdAt,
                deletedAt: queueData.deletedAt,
                address: queueData.address,
                hasTaken: hasTaken,
                currentNumber: queueNumber,
                queueDate: myTicketData?.queueDate ?? null,
                queueNumber: myTicketData?.queueNumber ?? null,
                status: myTicketData?.status ?? null,
                estimation: Messages.CANT_ESTIMATE,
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

    reportQueue: async (
        data: IAntrianController.IReportAntrianRequest,
        user: IAuth.IUserInformationData,
    ) => {
        try {
            if (data.reason.length < 6) {
                throw new ApiError(httpStatus.BAD_REQUEST, "Invalid Reason", true);
            }
            const map = {
                queueId: data.queueId,
                reason: data.reason,
                reportedBy: user,
            }
            await admin.firestore()
                .collection(FirestoreCollections.REPORTS)
                .add(map)
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    getMyTodayQueue: async (
        user: IAuth.IUserInformationData,
    ) => {
        try {
            const list: Array<any> = [];
            const userSnapshot = await admin.firestore()
                .collection(FirestoreCollections.USERS).doc(user.uid)
                .get();
            const userData = userSnapshot.data();
            if (!userData.queues) return list;

            const month = getCurrentUnixMonth()
            const day = getCurrentUnixDate();
            for (const e of userData.queues) {

                const ticketSnapshot = await admin.firestore()
                    .collection(FirestoreCollections.QUEUES)
                    .doc(e.queueId).collection(month.toString())
                    .doc(e.ticketId)
                    .get();
                const myTicketData = ticketSnapshot.data() as IAntrian.IAntrianTiket;
                if (day > myTicketData.createdDay) {
                    await admin.firestore().collection(FirestoreCollections.USERS).doc(user.uid).update({
                        queues: admin.firestore.FieldValue.arrayRemove(e)
                    })
                } else {
                    const queueSnapshot = await admin.firestore()
                        .collection(FirestoreCollections.QUEUES)
                        .doc(e.queueId)
                        .get();
                    const queueData = queueSnapshot.data() as IAntrian.IAntrianListInformation;
                    const map: IAntrian.IAntrialDetailInformation = {
                        queueId: queueSnapshot.id,
                        name: queueData.name,
                        description: queueData.description,
                        loket: queueData.loket,
                        startSchedule: queueData.startSchedule,
                        endSchedule: queueData.endSchedule,
                        createdBy: queueData.createdBy,
                        createdAt: queueData.createdAt,
                        deletedAt: queueData.deletedAt,
                        address: queueData.address,
                        hasTaken: true,
                        currentNumber: 0,
                        queueDate: myTicketData?.queueDate ?? null,
                        queueNumber: myTicketData?.queueNumber ?? null,
                        status: myTicketData?.status ?? null,
                        estimation: Messages.CANT_ESTIMATE,
                    }
                    list.push(map)
                }
            }
            return list;
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    nextQueue: async () => {
        try {
            const list: Array<any> = []
            const snapshot = await admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .limit(100)
                .get();
            if (snapshot.empty) return list
            snapshot.docs.forEach((e) => {
                const record = e.data();
                record.queueId = e.id;
                list.push(record)
            })
            return list
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
}
export { AntrianService }