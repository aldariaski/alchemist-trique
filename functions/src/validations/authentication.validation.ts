import { object, string, boolean } from "./general.validation";

const documentType = string.valid("SIUP", "NIB")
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

    postPASignUp: {
        body: object({
            companyName: string.required().max(100),
            companyEmail: string.required().max(50),
            password: string.required().max(20),
            phoneNumber: string.required().max(20),
            province: string.required().max(20),
            city: string.required().max(20),
            provinceCode: string.required().max(10),
            cityCode: string.required().max(10),
            documentType: documentType,
            documentNumber: string.required().max(50),
            npwp: string.required().max(20),
            perName: string.required().max(100),
            perEmail: string.required().max(50),
            perPhoneNumber: string.required().max(20), })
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
    },
<<<<<<< HEAD
    verify: {
        body: object({
            email: string.required(),
            isVerified: boolean.required()
        })
    },
=======
    postChangePassword: {
        body: object({
            newPassword: string.required().max(20)
        })
    },
    postPAbyName: {
        body: object({
            name: string.required().max(30) })
        },
>>>>>>> ecf03d6808cbb2a6b951308cc44d1234fab29a51
}

export { AuthenticationValidation }
