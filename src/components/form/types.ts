export interface Supplier {
  supplierId: number; 
  name: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
}
export interface FormValues {
  isActive: boolean;
  name: string;
  guuid: string;
  brand?: string;
  hsnCode?: string;
  price: number;
  mrp?: number;
  minStock?: number;
  discount?: number;
  weight?: number;
  dimensions?: string;
  volumeAmount: number;
  volumeUnit: string;
  description?: string;
}
