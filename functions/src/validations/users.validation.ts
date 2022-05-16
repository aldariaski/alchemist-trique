import { object, string } from "./general.validation";

const UserValidation = {
    searchUsers: {
        query: object({
            searchKey: string.required().max(50),
        })
    },
    postPAbyName: {
        body: object({
            name: string.required().max(30) })
        },
}

export { UserValidation }