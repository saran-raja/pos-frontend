export interface Company {
  id: number;
  companyCode: string;
  companyName: string;
  isRootCompany: boolean;
  isActive: boolean;
  guuid: string;
  createdDate: string;
  modifiedDate: string;
}
export interface Role {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}

