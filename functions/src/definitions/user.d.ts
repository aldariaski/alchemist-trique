import { IAuthController } from "./auth";

declare namespace IUser {
    interface IUserSummary {
        name: string;
        id: string;
    }

    interface IPAUserInformation {
        companyName: string;
        companyEmail: string;
        password: string;
        phoneNumber: string;
        province: string;
        city: string;
        provinceCode: string;
        cityCode: string;
        documentType: IAuthController.DocumentType;
        documentNumber: string;
        companyLogo: IImage.IImageInformation;
        npwp: string;
        perName: string;
        perEmail: string;
        perPhoneNumber: string;
    }

    interface IUserInformation {
        uid: string;
        name: string;
        email: string;
        password: string;
        phoneNumber: string;
        province: string;
        city: string;
        provinceCode: string;
        cityCode: string;
    }
}

declare namespace IUserController {
    interface ISearchUserRequest {
        searchKey?: string;
        startAfter?: string;
    }

    interface IPutUserRequest {
        name: string;
        email: string;
        phoneNumber: string;
        province: string;
        city: string;
        provinceCode: string;
        cityCode: string;
    }
}

export { IUser, IUserController }