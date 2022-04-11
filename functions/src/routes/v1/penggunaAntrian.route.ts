import express from "express";
import { PenggunaAntrianController } from "../../controllers/penggunaAntrian.controller";

const router = express.Router();
router.post("/finduser", PenggunaAntrianController.finduser)
export default router
