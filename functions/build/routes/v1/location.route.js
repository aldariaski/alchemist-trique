"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const _controllers_1 = require("@controllers");
const express_1 = (0, tslib_1.__importDefault)(require("express"));
const router = express_1.default.Router();
router.route("/province").get(_controllers_1.LocationController.getProvinces);
router.route("/province/:pathId").get(_controllers_1.LocationController.getProvinceById);
exports.default = router;
//# sourceMappingURL=location.route.js.map