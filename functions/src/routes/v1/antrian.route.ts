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

router.route("/").get(
    appAuth,
    AntrianController.getAllQueue,
);


router.route("/:pathId").get(
    appAuth,
    AntrianController.detailQueueToday,
);

export default router
