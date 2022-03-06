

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

router.route("/city").get(
    LocationController.getCities,
)

router.route("/city/:pathId").get(
    LocationController.getCityById,
)

export default router;