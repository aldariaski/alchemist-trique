"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateFirebaseIdToken = void 0;
const tslib_1 = require("tslib");
const functions = (0, tslib_1.__importStar)(require("firebase-functions"));
const admin = (0, tslib_1.__importStar)(require("firebase-admin"));
const error_messages_1 = require("../constants/error.messages");
const error_codes_1 = require("../constants/error.codes");
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const validateFirebaseIdToken = (req, res, next) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
<<<<<<< HEAD
    if (req.path.startsWith("/v1/authentication")) {
        return next();
    }
=======
    console.log(req.path);
<<<<<<< HEAD
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
=======
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
    if (req.path.startsWith("/v1/authentication")) {
        return next();
    }
    if (req.path.startsWith("/v1/location")) {
        return next();
    }
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
=======
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
    functions.logger.log("Check if request is authorized with Firebase ID token");
    const authorization = req.headers.authorization;
    if ((!authorization || !authorization.startsWith("Bearer "))) {
        functions.logger.error("No Firebase IDD token was passed as a Bearer token in the Authorization header.", "Make sure you authorize your request by providing the following HTTP header:", "Authorization: Bearer <Firebase ID Token>");
        res.status(http_status_1.default.UNAUTHORIZED).json({
            error: error_messages_1.ErrorMessages.UNAUTHORIZED,
            code: error_codes_1.ErrorCodes.UNAUTHORIZED,
        });
        return;
    }
    let idToken;
    if (authorization && authorization.startsWith("Bearer ")) {
        functions.logger.log("Found 'Authorization' header");
        // Read the ID Token from the Authorization header.
        idToken = authorization.split("Bearer ")[1];
    }
    else {
        // No cookie
        res.status(http_status_1.default.UNAUTHORIZED).json({
            error: error_messages_1.ErrorMessages.UNAUTHORIZED,
            code: error_codes_1.ErrorCodes.INVALID_ID_TOKEN,
        });
        return;
    }
    try {
        const decodedIdToken = yield admin.auth().verifyIdToken(idToken);
        functions.logger.log("ID Token correctly decoded", decodedIdToken);
        const user = yield admin.auth().getUser(decodedIdToken.uid);
        req.params.token = {
            uid: decodedIdToken.uid,
            displayName: user.displayName,
            email: decodedIdToken.email,
        };
        next();
    }
    catch (error) {
        functions.logger.error(error_messages_1.ErrorMessages.ID_TOKEN_VERIFY_ERROR, error);
        res.status(http_status_1.default.UNAUTHORIZED).json({
            error: error_messages_1.ErrorMessages.ID_TOKEN_VERIFY_ERROR,
            code: error_codes_1.ErrorCodes.ID_TOKEN_VERIFY_ERROR,
        });
        return;
    }
});
exports.validateFirebaseIdToken = validateFirebaseIdToken;
//# sourceMappingURL=validate.firebase.js.map