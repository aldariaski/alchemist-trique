import { IGeneral } from "./general";

declare namespace IAntrian {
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
    }
}

declare namespace IAntrianController {
    interface ICreateAntrianController {
        name: string;
        description: string;
        loket: string;
        jadwal: IAntrian.IJadwalAntrian;
    }
    // TODO: Untuk model, nanti akan didiskusikan lagi.
    interface IAmbilNomorAntrianController {
        toBeDiscuss: string;
        toBeDiscuss2: IGeneral.IUserInformation;
    }
}

export { IAntrianController, IAntrian };
