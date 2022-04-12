declare namespace IAuth {
  interface IUserInformationData {
    uid: string;
    displayName: string | undefined;
    email: string | undefined;
  }

  interface IToken {
    pathId: string;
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
    name: string;
    email: string;
    password: string;
    phoneNumber: string;
    province: string;
    city: string;
    provinceCode: string;
    cityCode: string;
    codoc: string;
    npwp: string;
    pername: string;
    peremail: string;
    perNumber: string;
    isVerified: boolean;
  }
  interface IPostForgotPasswordRequest {
    email: string;
  }

  interface IPostSignInRequest {
    email: string;
    password: string;
  }

  interface IVerify {
    email: string;
    isVerified: boolean;
  }
}

export { IAuth, IAuthController };
