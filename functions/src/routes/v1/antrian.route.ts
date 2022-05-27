import { appAuth } from "../../middlewares/auth";
import express from "express";
import { AntrianController } from "../../controllers/antrian.controller";
import { AntrianValidation } from "../../validations/antrian.validation";
import validate from "../../commons/validate";

const router = express.Router();
router.route("/").post(appAuth, AntrianController.createAntrian)
router.post("/take", appAuth, validate(AntrianValidation.postTakeQueueNumber), AntrianController.ambilNomorAntrian);
router.get("/detail/:pathId",AntrianController.getDetailAntrian);
router.route("/changeAntrian/:pathId").post(appAuth, AntrianController.changeAntrian);
export default router
