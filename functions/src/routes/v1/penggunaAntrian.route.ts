import { appAuth } from "../../middlewares/auth";
import express from "express";
import { PenggunaAntrianController } from "../../controllers/penggunaAntrian.controller";

const router = express.Router();
router.post("/finduser", appAuth, PenggunaAntrianController.finduser)
export default router
