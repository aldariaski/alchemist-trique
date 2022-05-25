import { object, string } from "./general.validation";

const AntrianValidation = {
    postTakeQueueNumber: {
        body: object({
            queueId: string.required().max(100),
            name: string.required().max(100)
        })
    },
    postReportQueue: {
        body: object({
            queueId: string.required().max(100),
            reason: string.required().max(2000)
        })
    },
}

export { AntrianValidation }