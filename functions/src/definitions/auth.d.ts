import {string} from "../validations/general.validation";

declare namespace IAuth {
  interface IUserInformationData {
    uid: string;
    displayName: string | undefined;
    email: string | undefined;
  }

  interface IToken {
    token: IUserInformationData;
  }
}

declare namespace IAuthController {
  interface IPostSignUpRequest {
    name: string;
    email: string;
    password: string;
    phoneNumber: string;
    province: string;
    city: string;
    provinceCode: string;
    cityCode: string;
  }
  interface IPostPASignUpRequest {
    coname: string;
    coemail: string;
    password: string;
    cophoneNumber: string;
    province: string;
    city: string;
    provinceCode: string;
    cityCode: string;
    codoc: string;
    npwp: string;
    pername: string;
    peremail: string;
    perNumber: string;
  }
}

export { IAuth, IAuthController };