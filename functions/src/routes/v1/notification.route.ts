import express from "express";
import { NotificationController } from "../../controllers";
import { appAuth } from "../../middlewares/auth";

const router = express.Router();

router.route("/request").get();

router.route("/fcm").get(
    appAuth,
    NotificationController.registerFCMToken,
);

router.route("/me").get(
    appAuth,
    NotificationController.getMyNotification,
);

export default router;