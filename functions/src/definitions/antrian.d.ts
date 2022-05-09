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
        startSchedule: IAntrian.IJadwalAntrian;
        endSchedule: IAntrian.IJadwalAntrian;
        address: string;
        createdAt: number;
        createdBy: IGeneral.IUserInformation;
        deletedAt: number?;
    }

    interface IAntrianTiket {
        takenBy: IGeneral.IUserInformation;
        createdAt: number;
        createdDay: number;
        queueDate: number;
        deletedAt: number?;
        queueNumber: number;
        queueId: string;
        status: AntrianTiketStatus;
    }

    
    interface IAntrialDetailInformation {
        queueId: string;
        name: string;
        description: string;
        loket: string;
        startSchedule: IAntrian.IJadwalAntrian;
        endSchedule: IAntrian.IJadwalAntrian;
        address: string;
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
        startSchedule: IAntrian.IJadwalAntrian;
        endSchedule: IAntrian.IJadwalAntrian;
        address: string;
    }
    
    interface IAmbilNomorAntrianController {
        queueId: string;
    }
}

export { IAntrianController, IAntrian };
