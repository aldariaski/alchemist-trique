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
  
  export { IAuth };
  