import multer from "multer-firebase";

/**
 * Multer midleware for upload file
 * @param acceptedFormatFile array accepted file format, eg. ["image/jpg"]
 * @param maximumFileSize number of maximum file size (in MB)
 * limit.fileSize is number of maximum file size (in Bytes)
 */
const multerMid = (acceptedFormatFile, maximumFileSize = 10): any =>
  multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: maximumFileSize * 1024 * 1024,
    },
    fileFilter: (_req, file, cb) => {
      if (acceptedFormatFile.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(null, false);
        return cb(new Error(`Only ${acceptedFormatFile.toString()} format allowed!`));
      }
    },
  });

export default multerMid;