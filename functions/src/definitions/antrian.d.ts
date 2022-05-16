import { IGeneral } from "./general";

declare namespace IAntrian {
    type AntrianTiketStatus = "CANCELED" | "FINISHED" | "WAITING"

    interface IJadwalAntrian {
        sunday: number;
        monday: number;
        tuesday: number;
        wednesday: number;
        thursday: number;
        friday: number;
        saturday: number;
    }

    interface IAntrianListInformation {
        name: string;
        description: string;
        loket: string;
        schedule: IAntrian.IJadwalAntrian;
        createdAt: number;
        createdBy: IGeneral.IUserInformation;
        deletedAt: number?;
    }

    interface IAntrianTiket {
        takenBy: IGeneral.IUserInformation;
        createdAt: number;
        queueDate: number;
        deletedAt: number?;
        queueNumber: number;
        queueId: string;
        status: AntrianTiketStatus;
    }

    
    interface IAntrianDetailInformation {
        queueId: string;
        name: string;
        description: string;
        loket: string;
        schedule: IAntrian.IJadwalAntrian;
        createdAt: number;
        createdBy: IGeneral.IUserInformation;
        hasTaken: boolean;
        queueDate: number?;
        deletedAt: number?;
        queueNumber: number?;
        currentNumber: number?;
        status: AntrianTiketStatus?;
        estimation: string?
    }
}

declare namespace IAntrianController {
    interface ICreateAntrianController {
        name: string;
        description: string;
        loket: string;
        schedule: IAntrian.IJadwalAntrian;
    }
    
    interface IAmbilNomorAntrianController {
        queueId: string;
    }

    interface IPostChangeAntrianRequest {
        name: string;
        description: string;
        loket: string;
        schedule: IAntrian.IJadwalAntrian;
    }
}

export { IAntrianController, IAntrian };
