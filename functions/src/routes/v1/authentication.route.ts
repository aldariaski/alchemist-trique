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

router.post("/signup",
    validate(AuthenticationValidation.postSignUp),
    AuthenticationController.signUp,
)

router.route("/forgot-password")
    .post(
        validate(AuthenticationValidation.postForgotPassword),
        AuthenticationController.forgotPassword,
    )
router.post("/signin",
    validate(AuthenticationValidation.postSignIn),
    AuthenticationController.signIn,
);

export default router;
