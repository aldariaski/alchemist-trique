import express from "express";
import { PenggunaAntrianController } from "../../controllers/penggunaAntrian.controller";

const router = express.Router();
router.post("/findUser", PenggunaAntrianController.finduser)
export default router
