import { IAntrianController } from "@definitions/antrian"
import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";

const AntrianService = {
    createAntrian: async (
        data: IAntrianController.ICreateAntrian) => {
        try {
            await admin.firestore().collection(FirestoreCollections.QUEUES).add({
                name: data.name,
                description: data.description,
                loket: data.loket,
                jadwal: data.jadwal,
                createdAt: data.createdAt,
                createdBy: data.createdBy,
            })
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }
}

export { AntrianService }
