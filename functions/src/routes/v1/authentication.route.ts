import { appAuth } from "../../middlewares/auth";
import express from "express";
import validate from "../../commons/validate";
import { AuthenticationController } from "../../controllers/authentication.controller";
import { AuthenticationValidation } from "../../validations/authentication.validation";
import multer from "../../middlewares/multer";

const router = express.Router();

router.post("/PAsignup",
    multer(["image/jpg", "image/jpeg", "image/png"], 2 * 1024 * 1024).single("picture"),
    validate(AuthenticationValidation.postPASignUp),
    AuthenticationController.pasignUp,
);

router.route("/logout").post(
    appAuth,
    AuthenticationController.logout,
)

router.route("/signup").post(
    validate(AuthenticationValidation.postSignUp),
    AuthenticationController.signUp,
)

router.route("/forgot-password")
    .post(
        validate(AuthenticationValidation.postForgotPassword),
        AuthenticationController.forgotPassword,
    )
router.post("/signin", validate(AuthenticationValidation.postSignIn), AuthenticationController.signIn);
router.route("/changePassword").post(appAuth, AuthenticationController.changePassword);
router.post("/getPAbyName", validate(AuthenticationValidation.postPAbyName), AuthenticationController.PAbyName);
export default router;
