export interface Transaction {
  id: string;
  type: 'sale' | 'expense' | 'supplier_payment';
  category: string;
  amount: number;
  description: string;
  date: string;
  receiptUrl?: string;
}

export interface InventoryItem {
  id: string;
  productName: string;
  quantity: number;
  costPrice: number;
  salePrice: number;
  dateReceived: string;
  lowStockThreshold: number;
}

export interface SalesData {
  date: string;
  sales: number;
  expenses: number;
  profit: number;
}

export interface DashboardStats {
  todaySales: number;
  monthSales: number;
  totalProfit: number;
  lowStockItems: number;
}