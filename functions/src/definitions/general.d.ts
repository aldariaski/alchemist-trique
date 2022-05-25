declare namespace IGeneral {
    type UnixTimestamp = number;
  
    interface IPath {
      pathId: string
    }

    interface IPagination {
      page?: number;
      limit?: number;
    }
  
    interface IUserInformation {
      uid: string;
      displayName: string | undefined;
      email: string | undefined;
    }
  
    interface ICreated {
      createdAt: UnixTimestamp;
      createdBy: IUserInformation;
    }
  
    interface IUpdated {
      updatedAt?: UnixTimestamp;
      updatedBy?: IUserInformation;
    }
  
    interface IDeleted {
      deletedAt?: UnixTimestamp;
      deletedBy?: IUserInformation;
    }
  
    interface IList<T> {
      totalFilteredData: number;
      items: T[];
    }
  
    interface IIdParam {
      id: string;
    }
  
    interface IFormattedIdParam {
      formattedId: string;
    }
  
    interface ICountAggregateResult {
      count: number;
    }
    interface ISearchParamRequest {
      search?: string;
    }
  }
  
  export { IGeneral };