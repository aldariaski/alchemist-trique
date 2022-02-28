import { IAuthController } from "../definitions";
import { db } from "../utils/db";
import * as admin from "firebase-admin"

const AuthenticationService = {
    signUp: async(
        data: IAuthController.IPostSignUpRequest) => {
            admin.auth().createUser({
                email: "email",
                password: "password",
                emailVerified: false
          })
          
            await db.users.add({
                name: data.name,
                email: data.email,
                password: data.password,
                phoneNumber: data.phoneNumber,
                province: data.province,
                city: data.city
            })
            return
        }
}

export { AuthenticationService }