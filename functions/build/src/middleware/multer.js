"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const multer_firebase_1 = (0, tslib_1.__importDefault)(require("multer-firebase"));
/**
 * Multer midleware for upload file
 * @param acceptedFormatFile array accepted file format, eg. ["image/jpg"]
 * @param maximumFileSize number of maximum file size (in MB)
 * limit.fileSize is number of maximum file size (in Bytes)
 */
const multerMid = (acceptedFormatFile, maximumFileSize = 10) => (0, multer_firebase_1.default)({
    storage: multer_firebase_1.default.memoryStorage(),
    limits: {
        fileSize: maximumFileSize * 1024 * 1024,
    },
    fileFilter: (_req, file, cb) => {
        if (acceptedFormatFile.includes(file.mimetype)) {
            cb(null, true);
        }
        else {
            cb(null, false);
            return cb(new Error(`Only ${acceptedFormatFile.toString()} format allowed!`));
        }
    },
});
exports.default = multerMid;
//# sourceMappingURL=multer.js.map