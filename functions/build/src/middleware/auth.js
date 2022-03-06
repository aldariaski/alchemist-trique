"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.appAuth = void 0;
const tslib_1 = require("tslib");
const admin = (0, tslib_1.__importStar)(require("firebase-admin"));
const error_messages_1 = require("../constants/error.messages");
const http_status_1 = (0, tslib_1.__importDefault)(require("http-status"));
const error_codes_1 = require("../constants/error.codes");
const appAuth = (req, res, next) => (0, tslib_1.__awaiter)(void 0, void 0, void 0, function* () {
    try {
        console.log("Decode idToken");
        const authorization = req.headers.authorization;
        const idToken = authorization === null || authorization === void 0 ? void 0 : authorization.split("Bearer ")[1];
        if (!idToken)
            throw Error(error_messages_1.ErrorMessages.ID_TOKEN_VERIFY_ERROR);
        const decodedIdToken = yield admin.auth().verifyIdToken(idToken);
        const user = yield admin.auth().getUser(decodedIdToken.uid);
        req.params.token = {
            uid: decodedIdToken.uid,
            displayName: user.displayName,
            email: decodedIdToken.email,
        };
        return next();
    }
    catch (error) {
        console.log(error_messages_1.ErrorMessages.ID_TOKEN_VERIFY_ERROR, error);
        res.status(http_status_1.default.UNAUTHORIZED).json({
            error: error_messages_1.ErrorMessages.ID_TOKEN_VERIFY_ERROR,
            code: error_codes_1.ErrorCodes.ID_TOKEN_VERIFY_ERROR,
        });
        return next(error);
    }
});
exports.appAuth = appAuth;
//# sourceMappingURL=auth.js.map