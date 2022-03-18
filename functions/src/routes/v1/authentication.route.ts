import express from "express";
import validate from "../../commons/validate";
import { AuthenticationController } from "../../controllers/authentication.controller";
import { AuthenticationValidation } from "../../validations/authentication.validation";

const router = express.Router();
router.post("/PAsignup", validate(AuthenticationValidation.postPASignUp), AuthenticationController.pasignUp);
router.post("/signup",
    validate(AuthenticationValidation.postSignUp),
    AuthenticationController.signUp,
)

router.route(
    "/forgot-password").post(
        validate(AuthenticationValidation.postForgotPassword),
        AuthenticationController.forgotPassword,
    )
router.post("/signin", validate(AuthenticationValidation.postSignIn), AuthenticationController.signIn);
export default router;
