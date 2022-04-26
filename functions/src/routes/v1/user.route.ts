import { UserController } from "../../controllers";
import express from "express";

const router = express.Router();
router.get("/detail/:pathId",
    UserController.getDetailUser,
);

export default router;
