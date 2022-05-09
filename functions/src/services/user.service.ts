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
    PembukaAntrianByName: async (
        data: IUserController.ISearchPAbyNameRequest) => {
        try {
            const listDataPA = [];
            (await admin.firestore().collection(FirestoreCollections.PAUSERS).limit(100).get()).forEach( (dataPA) => {
                
                if (dataPA.data().perName == null) {
                    return 
                }
                if((dataPA.data().perName.toLowerCase()).includes((data.name).toLowerCase())) {
                    listDataPA.push(dataPA)
                }
            });
                
            return listDataPA
        }
        catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }

}

export { UserService }
