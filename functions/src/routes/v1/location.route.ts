

// import { appAuth } from "@middlewares/auth";
import express from "express";
import { LocationController } from "../../controllers";

const router = express.Router();

router.route("/province").get(
    LocationController.getProvinces,
);

router.route("/province/:pathId").get(
    LocationController.getProvinceById,
)

export default router;