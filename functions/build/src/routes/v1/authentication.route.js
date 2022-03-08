"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const express_1 = (0, tslib_1.__importDefault)(require("express"));
<<<<<<< HEAD
const router = express_1.default.Router();
=======
<<<<<<< HEAD
const validate_1 = (0, tslib_1.__importDefault)(require("../../commons/validate"));
const authentication_controller_1 = require("../../controller/authentication.controller");
const authentication_validation_1 = require("../../validations/authentication.validation");
const router = express_1.default.Router();
router.post("/signup", (0, validate_1.default)(authentication_validation_1.AuthenticationValidation.postSignUp), authentication_controller_1.AuthenticationController.signUp);
=======
const router = express_1.default.Router();
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
>>>>>>> 09749f2dd0357176cacefa406ed97f8e3515cdfc
exports.default = router;
//# sourceMappingURL=authentication.route.js.map