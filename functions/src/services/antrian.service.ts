import { IAntrian, IAntrianController, IGeneral } from "../definitions"
import { IAuth } from "../definitions"
import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";
import { getCurrentUnixTimestamp, getCurrentUnixMonth, getCurrentUnixDate } from ".././utils/datetime";
import { Messages } from "../constants/messages";
import { NotificationService } from "./notification.service";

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

            const ticketResult = await ticketRef.add(map);
            const ticketId = ticketResult.id;

            await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(user.uid)
                .update({
                    queues: admin.firestore.FieldValue.arrayUnion({
                        queueId: map.queueId,
                        ticketId: ticketId,
                    })
                })

            const userNapshot = await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(user.uid).get()
            NotificationService.createNotification({
                title: "Sukses mengambil antrian",
                description: `Kamu dalam antrian ${data.name} dengan nomor tiket AO-${queueNumber}, Jangan sampai terlewat ya`,
                fcmToken: userNapshot.data()?.fcmToken,
                uid: userNapshot.data()?.uid ?? "",
            });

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

            const usersSnapshot = await ref
                .where("status", "==", "WAITING")
                .where("createdDay", "==", day)
                .orderBy("queueNumber", "asc").get();
            
            const list:any[] = [];
            usersSnapshot.docs.forEach((e) => {
                const record = e.data();
                record.ticketId = e.id;
                list.push(record)
            })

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
            let myTicketId: string;
            if (hasTaken) {
                myTicketData = myTicketSnapshot.docs[0].data() as IAntrian.IAntrianTiket;
                myTicketId = myTicketSnapshot.docs[0].id;
            }

            const map: IAntrian.IAntrialDetailInformation = {
                queueId: queueSnapshot.id,
                queueTicketId: myTicketId,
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
                users: list,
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
                const myTicketId = e.id;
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
                        queueTicketId: myTicketId,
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
                        users: [],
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

    nextQueue: async (
        data: IAntrianController.INextQueueRequest,
    ) => {
        try {
            const month = getCurrentUnixMonth()
            await admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(data.queueId)
                .collection(month.toString())
                .doc(data.ticketId)
                .update({
                    status: "FINISHED"
                });
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    cancelQueue: async (
        data: IAntrianController.IDeleteTicketRequest,
        user: IAuth.IUserInformationData,
    ) => {
        try {
            const month = getCurrentUnixMonth()
            await admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(data.queueId)
                .collection(month.toString())
                .doc(data.queueTicketId)
                .delete();

            const userNapshot = await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(user.uid).get()

            admin.firestore().collection(FirestoreCollections.USERS)
                .doc(user.uid).update({
                    queues: admin.firestore.FieldValue.arrayRemove({
                        queueId: data.queueId,
                        ticketId: data.queueTicketId
                    })
                })
            NotificationService.createNotification({
                title: "Membatalkan antrian",
                description: `Kamu membatalkan antrian dengan ticketId ${data.queueTicketId}`,
                fcmToken: userNapshot.data()?.fcmToken,
                uid: userNapshot.data()?.uid ?? "",
            });
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    notifyUser: async (
        data: IAntrianController.INotifyUserRequest,
    ) => {
        try {
            const queueRef = admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .doc(data.queueId);
            const queueSnapshot = await queueRef.get();
            const queueData = queueSnapshot.data() as IAntrian.IAntrianListInformation;
            const userNapshot = await admin.firestore()
                .collection(FirestoreCollections.USERS)
                .doc(data.uid).get()
            NotificationService.createNotification({
                title: "Kamu Dipanggil!",
                description: `Antrian ${queueData.name} memanggilmu, jangan sampai terlewat!`,
                fcmToken: userNapshot.data()?.fcmToken,
                uid: userNapshot.data()?.uid ?? "",
            });
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
    myQueue: async (
        user: IAuth.IUserInformationData,
        query: IGeneral.ISearchParamRequest,
    ) => {
        try {
            const list: any[] = [];
            const queueRef = admin.firestore()
                .collection(FirestoreCollections.QUEUES)
                .where("createdBy.uid", "==", user.uid);
            const queueSnapshot = await queueRef.get();
            queueSnapshot.docs.forEach((e) => {
                const data = e.data();
                data.queueId = e.id;
                if (query.search) {
                    const search = query.search.toLowerCase()
                    if (data.name?.toLowerCase()?.includes(search) || data.loket?.toLowerCase()?.includes(search) ||
                        data.queueId?.toLowerCase()?.includes(search) || data.address?.toLowerCase()?.includes(search)) {
                        list.push(data);
                    }
                } else {
                    list.push(data);
                }
            });
            return list;
        } catch (error) {
            functions.logger.log(error)
            if (error instanceof ApiError) throw error
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },
}
export { AntrianService }