import { IPenggunaAntrian } from "../definitions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";

const PenggunaAntrianService ={
    findUser:async(
        data: IPenggunaAntrian.IFindUser) =>{
            return(admin.firestore().collection(FirestoreCollections.USERS).where(data.name , "==",true))
    }

}
export{ PenggunaAntrianService} 