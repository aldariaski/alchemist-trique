declare namespace ILocation {
    interface ILocationInformation {
        code: string,
        parent: string,
        name: string,
        lat: double,
        lng: double,
        postal: string,
    }
}

declare namespace ILocationController {
    interface IGetLocationRequest {
        code?: string,
    }

    interface IGetLocationParamRequest {
        parentCode?: string,
    }
}