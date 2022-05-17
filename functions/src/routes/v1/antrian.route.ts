import { appAuth } from "../../middlewares/auth";
import express from "express";
import { AntrianController } from "../../controllers/antrian.controller";
import { AntrianValidation } from "../../validations/antrian.validation";
import validate from "../../commons/validate";

const router = express.Router();

router.route("/").post(
    appAuth,
    AntrianController.createAntrian,
)

router.route("/take").post(
    appAuth,
    validate(AntrianValidation.postTakeQueueNumber),
    AntrianController.ambilNomorAntrian,
);

router.route("/report").post(
    appAuth,
    validate(AntrianValidation.postReportQueue),
    AntrianController.ambilNomorAntrian,
);

router.route("/").get(
    appAuth,
    AntrianController.getAllQueue,
);

router.route("/today/me").get(
    appAuth,
    AntrianController.getMyTodayQueue,
);

router.route("/:pathId").get(
    appAuth,
    AntrianController.detailQueueToday,
);

router.route("/:pathId/next").get(
    appAuth,
    AntrianController.nextQueue,
);

export default router
