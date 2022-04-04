import { appAuth } from "../../middlewares/auth";
import express from "express";
import { AntrianController } from "../../controllers/antrian.controller";

const router = express.Router();
router.post("/createAntrian", appAuth, AntrianController.createAntrian)
export default router
