import { Timestamp } from 'firebase/firestore';

export interface CashCollection {
  id: string;
  amount: number;
  source: 'Achyutam Fruitam FrizBee' | 'Achyutam Fruitam Satellite' | 'Other';
  sourceOther?: string;
  collectorName: string;
  collectionDate: Timestamp;
  notes?: string;
  enteredBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Expense {
  id: string;
  amount: number;
  category: 'Shop Groceries' | 'Shop Orders' | 'Withdrawals from Shop' | 
            'Purchase Orders' | 'Utilities' | 'Salaries/Wages' | 
            'Transportation' | 'Miscellaneous';
  description: string;
  payerName: string;
  payeeName?: string;
  paymentMethod: 'Cash' | 'UPI' | 'Bank Transfer' | 'Card' | 'Cheque';
  transactionDate: Timestamp;
  notes?: string;
  enteredBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface AuditLog {
  id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  entityType: 'CashCollection' | 'Expense';
  entityId: string;
  performedBy: string;
  performedAt: Timestamp;
  details: string;
}

export type NewCashCollection = Omit<CashCollection, 'id' | 'createdAt' | 'updatedAt'>;
export type NewExpense = Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>;
export type NewAuditLog = Omit<AuditLog, 'id'>;