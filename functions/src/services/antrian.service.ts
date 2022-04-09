import { IAntrian, IAntrianController } from "@definitions/antrian"
import { IAuth } from "@definitions/auth"
import httpStatus from "http-status";
import { ApiError } from "../commons";
import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";
import { getCurrentUnixTimestamp } from ".././utils/datetime";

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
                createdBy: user
            }
            await admin.firestore().collection(FirestoreCollections.QUEUES).add(map)
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    },

    ambilNomorAntrian : async (
        data: IAntrianController.IAmbilNomorAntrianController,
        user: IAuth.IUserInformationData) => {
        try {
            // TODO: Untuk model, nanti akan didiskusikan lagi.
            const map: IAntrianController.IAmbilNomorAntrianController = {
                toBeDiscuss: data.toBeDiscuss,
                toBeDiscuss2: user
            }
            await admin.firestore().collection(FirestoreCollections.QUEUES).add(map)
        } catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }
}

export { AntrianService }
