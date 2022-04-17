import { object, string } from "./general.validation";

const AntrianValidation = {
    postTakeQueueNumber: {
        body: object({
            antrianId: string.required().max(100),
        })
    }
}

export { AntrianValidation }