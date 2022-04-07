"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const express_1 = (0, tslib_1.__importDefault)(require("express"));
const validate_1 = (0, tslib_1.__importDefault)(require("../../commons/validate"));
const authentication_controller_1 = require("../../controller/authentication.controller");
const authentication_validation_1 = require("../../validations/authentication.validation");
const router = express_1.default.Router();
router.post("/signup", (0, validate_1.default)(authentication_validation_1.AuthenticationValidation.postSignUp), authentication_controller_1.AuthenticationController.signUp);
<<<<<<< HEAD
<<<<<<< HEAD
=======
router.post("/PAsignup", (0, validate_1.default)(authentication_validation_1.AuthenticationValidation.postPASignUp), authentication_controller_1.AuthenticationController.pasignUp);
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
router.post("/PAsignup", (0, validate_1.default)(authentication_validation_1.AuthenticationValidation.postPASignUp), authentication_controller_1.AuthenticationController.pasignUp);
=======
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
const router = express_1.default.Router();
exports.default = router;
//# sourceMappingURL=authentication.route.js.map