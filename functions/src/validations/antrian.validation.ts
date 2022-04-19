import { object, string } from "./general.validation";

const AntrianValidation = {
    postTakeQueueNumber: {
        body: object({
            antrianId: string.required().max(100),
        })
    },
    searchAntrian: {
        query: object({
            searchKey: string.required().max(50),
        })
    }
}

export { AntrianValidation }