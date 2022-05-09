import { UserController } from "../../controllers";
import express from "express";
import { appAuth } from "../../middlewares/auth";

const router = express.Router();

router.get("/detail/:pathId",
    UserController.getDetailUser,
);

router.put("",
    appAuth,
    UserController.updateProfile,
);

export default router;
