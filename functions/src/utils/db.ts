import * as admin from "firebase-admin";
import { FirestoreCollections } from "../constants/firestore.collections";

const db = {
    users: admin.firestore().collection(FirestoreCollections.USERS)
}

export { db }