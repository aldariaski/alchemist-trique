import validate from "@server/commons/validate";
import { AuthenticationController } from "@server/controllers/authentication.controller";
import { AuthenticationValidation } from "@server/validations/authentication.validation";
import express from "express";

const router = express.Router();
router.post("/signup", validate(AuthenticationValidation.postSignUp), AuthenticationController.signUp);
router.post("/signin", validate(AuthenticationValidation.postSignIn), AuthenticationController.signIn);
router.post("/PAsignup", validate(AuthenticationValidation.postPASignUp), AuthenticationController.pasignUp);
export default router;

