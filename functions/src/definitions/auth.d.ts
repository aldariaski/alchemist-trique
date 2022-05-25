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
  type DocumentType = "SIUP" | "NIB"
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
    companyName: string;
    companyEmail: string;
    password: string;
    phoneNumber: string;
    province: string;
    city: string;
    provinceCode: string;
    cityCode: string;
    documentType: DocumentType;
    documentNumber: string;
    npwp: string;
    perName: string;
    perEmail: string;
    perPhoneNumber: string;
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
    //isVerified: true;
  }
  interface IPostChangePasswordRequest {
    email: string;
    oldPassword: string;
    newPassword: string;
  }
  interface IPostPAbyNameRequest {
    name: string;
  }
}

export { IAuth, IAuthController };
