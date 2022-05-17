import { appAuth } from "../../middlewares/auth";
import express from "express";
import validate from "../../commons/validate";
import { AuthenticationController } from "../../controllers/authentication.controller";
import { AuthenticationValidation } from "../../validations/authentication.validation";

const router = express.Router();

router.route("/logout").post(
    appAuth,
    AuthenticationController.logout,
)

router.route("/PAsignup").post(
    validate(AuthenticationValidation.postPASignUp),
    AuthenticationController.pasignUp,
);

router.route("/signup").post(
    validate(AuthenticationValidation.postSignUp),
    AuthenticationController.signUp,
)

router.route("/forgot-password").post(
    validate(AuthenticationValidation.postForgotPassword),
    AuthenticationController.forgotPassword,
)
router.post("/signin",
    validate(AuthenticationValidation.postSignIn),
    AuthenticationController.signIn,
);

router.route("/changePassword").post(
    appAuth,
    AuthenticationController.changePassword,
);
export default router;
