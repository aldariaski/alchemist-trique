declare namespace IAntrianController {
    interface ICreateAntrian {
        name: string;
        description: string;
        loket: string;
        jadwal: number;
        createdAt: number;
        createdBy: string;
    }
}

export { IAntrianController };
