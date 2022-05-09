import { IPenggunaAntrian } from "../definitions"
import { ApiError } from "../commons";
import httpStatus from "http-status";
import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";

const PenggunaAntrianService ={
    findUser:async(
        data: IPenggunaAntrian.IFindUser) =>{
        try {
            const listDataUsers = [];
            (await admin.firestore().collection(FirestoreCollections.USERS).limit(100).get()).forEach( (dataUsers) => {
                
                if (dataUsers.data().name == null) {
                    return 
                }
                if((dataUsers.data().name.toLowerCase()).includes((data.name).toLowerCase())) {
                    listDataUsers.push(dataUsers)
                }
            });
                
            return listDataUsers
        }
        catch (error) {
            functions.logger.log(error)
            throw new ApiError(httpStatus.BAD_REQUEST, "Bad Request", true)
        }
    }

}
export{ PenggunaAntrianService} 