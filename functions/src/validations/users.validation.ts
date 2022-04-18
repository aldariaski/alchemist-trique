import { object, string } from "./general.validation";

const UserValidation = {
    searchUsers: {
        query: object({
            searchKey: string.required().max(50),
        })
    }
}

export { UserValidation }