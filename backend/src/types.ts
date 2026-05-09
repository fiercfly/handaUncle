export interface LineItem {
  name: string;
  amount: number;
}

export interface Receipt {
  id: string;
  merchantName: string;
  date: Date | null;
  total: number;
  currency: string;
  imagePath: string;
  status: 'extracted' | 'corrected';
  lineItems: LineItem[];
  createdAt: Date;
}
