import { appAuth } from "../../middlewares/auth";
import express from "express";
import validate from "../../commons/validate";
import { AuthenticationController } from "../../controllers/authentication.controller";
import { AuthenticationValidation } from "../../validations/authentication.validation";

const router = express.Router();
router.post("/signup", validate(AuthenticationValidation.postSignUp), AuthenticationController.signUp)
router.route('/logout').post(appAuth, AuthenticationController.logout)
export default router;
