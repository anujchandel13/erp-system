export type TKeysWithAny = {
  [key: string]: any;
};

export interface IListingType {
  records: any[];
  page: number;
  pageSize: number;
  totalCount: number;
  unReadCount?: number;
}


export type FindOptions = {
  includePassword?: boolean; // include hashed password in select
  withDeleted?: boolean;     // include soft-deleted users (deletedAt != null)
};

