// import * as admin from "firebase-admin";
// import mimeTypes from "mime-types";
// import randomstring from "randomstring";
// import { IImage } from "../definitions";
// import { getCurrentUnixTimestamp } from "./datetime";

// const bucket = admin.storage().bucket()

// export const uploadFile = (file: Express.Multer.File, preName: string, folder: string): Promise<IImage.IImageInformation> =>
//   new Promise((resolve, reject) => {
//     const { buffer, mimetype } = file;
//     const newFileName = `${preName}_${getCurrentUnixTimestamp()}${randomstring.generate(12)}.${mimeTypes.extension(
//       mimetype,
//     )}`;
//     const blob = bucket.file(folder + newFileName);
//     const blobStream = blob.createWriteStream({
//       resumable: false,
//     });
//     blobStream
//       .on("finish", () => {
//         blob.getSignedUrl({ action: "read", expires: "01-01-2499" }).then(signedUrls => {
//           const obj = {
//             fileName: preName,
//             ref: folder + newFileName,
//             type: mimetype,
//             lqUrl: signedUrls[0],
//             mqUrl: signedUrls[0],
//         }
//           resolve(obj)
//         })
//       })
//       .on("error", () => {
//         reject();
//       })
//       .end(buffer);
//   })