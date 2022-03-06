"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const tslib_1 = require("tslib");
const admin = (0, tslib_1.__importStar)(require("firebase-admin"));
const firestore_collections_1 = require("../constants/firestore.collections");
// admin.initializeApp()
const db = {
    users: admin.firestore().collection(firestore_collections_1.FirestoreCollections.USERS)
};
exports.db = db;
//# sourceMappingURL=db.js.map