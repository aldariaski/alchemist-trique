import express from "express";
import validate from "../../commons/validate";
import { AuthenticationController } from "../../controllers/authentication.controller";
import { AuthenticationValidation } from "../../validations/authentication.validation";

const router = express.Router();
router.post("/signup",
    validate(AuthenticationValidation.postSignUp),
    AuthenticationController.signUp,
)

router.route(
    "/forgot-password").post(
        validate(AuthenticationValidation.postForgotPassword),
        AuthenticationController.forgotPassword,
    )
export default router;
