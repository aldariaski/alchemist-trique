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

    interface IAntrianInformation {
        name: string;
        description: string;
        loket: string;
        jadwal: IAntrian.IJadwalAntrian;
        createdAt: number;
        createdBy: IGeneral.IUserInformation;
        deletedAt: null;
    }

    interface IAntrianTiket {
        takenBy: IGeneral.IUserInformation;
        createdAt: number;
        queueDate: number;
        deletedAt: number?;
        queueNumber: number;
        antrianId: string;
        status: AntrianTiketStatus;
    }
}

declare namespace IAntrianController {
    interface ICreateAntrianController {
        name: string;
        description: string;
        loket: string;
        jadwal: IAntrian.IJadwalAntrian;
    }
    
    interface IAmbilNomorAntrianController {
        antrianId: string;
    }
}

export { IAntrianController, IAntrian };
