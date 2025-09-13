export interface IUser {
  id: number;
  name?: string | null;
  email: string;
  companyId?: number;
  roleId?: number;
  createdBy?: number | null
  password?: string;
  companyName?: string | null;
  roleName?: string | null;
  company?: { name: string};
  role?: { name: string};
}