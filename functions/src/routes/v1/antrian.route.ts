import { appAuth } from "../../middlewares/auth";
import express from "express";
import { AntrianController } from "../../controllers/antrian.controller";

const router = express.Router();
router.route("/").post(appAuth, AntrianController.createAntrian)
router.route("/takeQueueNumber").post(appAuth, AntrianController.ambilNomorAntrian)
export default router
