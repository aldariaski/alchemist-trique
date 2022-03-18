"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenticationValidation = void 0;
const general_validation_1 = require("./general.validation");
const AuthenticationValidation = {
    postSignUp: {
        body: (0, general_validation_1.object)({
            name: general_validation_1.string.required().max(30),
            email: general_validation_1.string.required().max(50),
            password: general_validation_1.string.required().max(20),
            phoneNumber: general_validation_1.string.required().max(20),
            province: general_validation_1.string.required().max(20),
            city: general_validation_1.string.required().max(20),
            provinceCode: general_validation_1.string.required().max(10),
            cityCode: general_validation_1.string.required().max(10),
        })
    },
    postPASignUp: {
        body: (0, general_validation_1.object)({
            name: general_validation_1.string.required().max(30),
            email: general_validation_1.string.required().max(50),
            password: general_validation_1.string.required().max(20),
            phoneNumber: general_validation_1.string.required().max(20),
            province: general_validation_1.string.required().max(20),
            city: general_validation_1.string.required().max(20),
            provinceCode: general_validation_1.string.required().max(10),
            cityCode: general_validation_1.string.required().max(10),
            codoc: general_validation_1.string.required().max(20),
            npwp: general_validation_1.string.required().max(20),
            pername: general_validation_1.string.required().max(30),
            peremail: general_validation_1.string.required().max(50),
            perNumber: general_validation_1.string.required().max(20),
        })
    }
};
exports.AuthenticationValidation = AuthenticationValidation;
//# sourceMappingURL=authentication.validation.js.map