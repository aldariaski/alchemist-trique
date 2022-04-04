declare namespace IAntrianController {
    interface ICreateAntrian {
        name: string;
        description: string;
        loket: string;
        jadwal: Date;
    }
}

export { IAntrianController };
