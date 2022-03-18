import { object, string } from "./general.validation";

const AuthenticationValidation = {
    postSignUp: {
        body: object({
            name: string.required().max(30),
            email: string.required().max(50),
            password: string.required().min(8).max(20),
            phoneNumber: string.required().max(20),
            province: string.required().max(20),
            city: string.required().max(20),
            provinceCode: string.required().max(10),
            cityCode: string.required().max(10),
        })
    },

    postForgotPassword: {
        body: object({
            email: string.required()
        })
    },
    postSignIn: {
        body: object({
            email: string.required().max(50),
            password: string.required().max(20)
        })
    }
}

export { AuthenticationValidation }