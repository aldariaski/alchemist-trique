import { appAuth } from "../../middlewares/auth";
import express from "express";
import validate from "../../commons/validate";
import { AuthenticationController } from "../../controllers/authentication.controller";
import { AuthenticationValidation } from "../../validations/authentication.validation";

const router = express.Router();
router.route("/logout").post(appAuth, AuthenticationController.logout)
router.post("/PAsignup", validate(AuthenticationValidation.postPASignUp), AuthenticationController.pasignUp);
router.post("/signup",
    validate(AuthenticationValidation.postSignUp),
    AuthenticationController.signUp,
)

router.route("/forgot-password")
    .post(
        validate(AuthenticationValidation.postForgotPassword),
        AuthenticationController.forgotPassword,
    )

router.post("/verify", validate(AuthenticationValidation.verify), AuthenticationController.verify);
//router.route("/verify").post(appAuth, AuthenticationController.verify);
router.post("/signin", validate(AuthenticationValidation.postSignIn), AuthenticationController.signIn);
router.route("/changePassword").post(appAuth, AuthenticationController.changePassword);

export default router;
