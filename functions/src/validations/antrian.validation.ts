import { object, string } from "./general.validation";

const AntrianValidation = {
    postTakeQueueNumber: {
        body: object({
            queueId: string.required().max(100),
        })
    }
}

export { AntrianValidation }
