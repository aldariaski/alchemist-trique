import { IPenggunaAntrian } from "../definitions"
import * as admin from "firebase-admin"
import { FirestoreCollections } from "../constants/firestore.collections";

const PenggunaAntrianService ={
    Finduser:async(
        data: IPenggunaAntrian.IUserFind) =>{
            return(admin.firestore().collection(FirestoreCollections.USERS).where(data.name , "==",true))
    }

}
export{ PenggunaAntrianService} 