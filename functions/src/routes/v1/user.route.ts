import { UserController } from "../../controllers";
import express from "express";
import validate from "../../commons/validate";
import { UserValidation } from "../../validations/users.validation";

const router = express.Router();
router.get("/detail/:pathId",
    UserController.getDetailUser,
);
router.get("/getPAbyName", validate(UserValidation.postPAbyName), UserController.PAbyName);

export default router;
