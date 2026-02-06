import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  orderBy, 
  Timestamp,
  where
} from 'firebase/firestore';
import { db, isConfigValid } from '../config/firebase';
import type { CashCollection, NewCashCollection, Expense, NewExpense, AuditLog } from '../types';

// Demo data storage (in-memory)
let demoCollections: CashCollection[] = [];
let demoExpenses: Expense[] = [];
let demoAuditLogs: AuditLog[] = [];
let idCounter = 1;

const COLLECTIONS_REF = db ? collection(db, 'collections') : null;
const EXPENSES_REF = db ? collection(db, 'expenses') : null;
const AUDIT_LOG_REF = db ? collection(db, 'auditLogs') : null;

// Generate demo ID
const generateId = () => `demo-${idCounter++}`;

// Audit Log helper
const logAction = async (
  action: AuditLog['action'],
  entityType: AuditLog['entityType'],
  entityId: string,
  performedBy: string,
  details: string
) => {
  const logEntry: AuditLog = {
    id: generateId(),
    action,
    entityType,
    entityId,
    performedBy,
    performedAt: Timestamp.now(),
    details,
  };

  if (isConfigValid && AUDIT_LOG_REF) {
    await addDoc(AUDIT_LOG_REF, logEntry);
  } else {
    demoAuditLogs.unshift(logEntry);
  }
};

// Cash Collection Services
export const addCollection = async (
  data: NewCashCollection, 
  userName: string
): Promise<string> => {
  const now = Timestamp.now();
  
  if (isConfigValid && COLLECTIONS_REF) {
    const docRef = await addDoc(COLLECTIONS_REF, {
      ...data,
      collectionDate: data.collectionDate,
      createdAt: now,
      updatedAt: now,
    });
    
    await logAction('CREATE', 'CashCollection', docRef.id, userName, 
      `Added collection of ₹${data.amount} from ${data.source}`);
    
    return docRef.id;
  } else {
    // Demo mode
    const id = generateId();
    const newCollection: CashCollection = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };
    demoCollections.unshift(newCollection);
    
    await logAction('CREATE', 'CashCollection', id, userName, 
      `Added collection of ₹${data.amount} from ${data.source}`);
    
    return id;
  }
};

export const updateCollection = async (
  id: string, 
  data: Partial<NewCashCollection>, 
  userName: string
): Promise<void> => {
  if (isConfigValid && db) {
    const docRef = doc(db, 'collections', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now(),
    });
  } else {
    // Demo mode
    const index = demoCollections.findIndex(c => c.id === id);
    if (index !== -1) {
      demoCollections[index] = {
        ...demoCollections[index],
        ...data,
        updatedAt: Timestamp.now(),
      };
    }
  }
  
  await logAction('UPDATE', 'CashCollection', id, userName,
    `Updated collection: ${Object.keys(data).join(', ')}`);
};

export const deleteCollection = async (
  id: string, 
  userName: string
): Promise<void> => {
  if (isConfigValid && db) {
    const docRef = doc(db, 'collections', id);
    await deleteDoc(docRef);
  } else {
    // Demo mode
    demoCollections = demoCollections.filter(c => c.id !== id);
  }
  
  await logAction('DELETE', 'CashCollection', id, userName,
    `Deleted collection`);
};

export const getCollections = async (startDate?: Date, endDate?: Date): Promise<CashCollection[]> => {
  if (isConfigValid && COLLECTIONS_REF) {
    let q = query(COLLECTIONS_REF, orderBy('collectionDate', 'desc'));
    
    if (startDate && endDate) {
      q = query(
        COLLECTIONS_REF,
        where('collectionDate', '>=', Timestamp.fromDate(startDate)),
        where('collectionDate', '<=', Timestamp.fromDate(endDate)),
        orderBy('collectionDate', 'desc')
      );
    }
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as CashCollection));
  } else {
    // Demo mode - return in-memory data
    let result = [...demoCollections];
    if (startDate && endDate) {
      result = result.filter(c => {
        const date = c.collectionDate.toDate();
        return date >= startDate && date <= endDate;
      });
    }
    return result;
  }
};

// Expense Services
export const addExpense = async (
  data: NewExpense, 
  userName: string
): Promise<string> => {
  const now = Timestamp.now();
  
  if (isConfigValid && EXPENSES_REF) {
    const docRef = await addDoc(EXPENSES_REF, {
      ...data,
      transactionDate: data.transactionDate,
      createdAt: now,
      updatedAt: now,
    });
    
    await logAction('CREATE', 'Expense', docRef.id, userName,
      `Added expense of ₹${data.amount} for ${data.category}`);
    
    return docRef.id;
  } else {
    // Demo mode
    const id = generateId();
    const newExpense: Expense = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };
    demoExpenses.unshift(newExpense);
    
    await logAction('CREATE', 'Expense', id, userName,
      `Added expense of ₹${data.amount} for ${data.category}`);
    
    return id;
  }
};

export const updateExpense = async (
  id: string, 
  data: Partial<NewExpense>, 
  userName: string
): Promise<void> => {
  if (isConfigValid && db) {
    const docRef = doc(db, 'expenses', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now(),
    });
  } else {
    // Demo mode
    const index = demoExpenses.findIndex(e => e.id === id);
    if (index !== -1) {
      demoExpenses[index] = {
        ...demoExpenses[index],
        ...data,
        updatedAt: Timestamp.now(),
      };
    }
  }
  
  await logAction('UPDATE', 'Expense', id, userName,
    `Updated expense: ${Object.keys(data).join(', ')}`);
};

export const deleteExpense = async (
  id: string, 
  userName: string
): Promise<void> => {
  if (isConfigValid && db) {
    const docRef = doc(db, 'expenses', id);
    await deleteDoc(docRef);
  } else {
    // Demo mode
    demoExpenses = demoExpenses.filter(e => e.id !== id);
  }
  
  await logAction('DELETE', 'Expense', id, userName,
    `Deleted expense`);
};

export const getExpenses = async (startDate?: Date, endDate?: Date): Promise<Expense[]> => {
  if (isConfigValid && EXPENSES_REF) {
    let q = query(EXPENSES_REF, orderBy('transactionDate', 'desc'));
    
    if (startDate && endDate) {
      q = query(
        EXPENSES_REF,
        where('transactionDate', '>=', Timestamp.fromDate(startDate)),
        where('transactionDate', '<=', Timestamp.fromDate(endDate)),
        orderBy('transactionDate', 'desc')
      );
    }
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Expense));
  } else {
    // Demo mode - return in-memory data
    let result = [...demoExpenses];
    if (startDate && endDate) {
      result = result.filter(e => {
        const date = e.transactionDate.toDate();
        return date >= startDate && date <= endDate;
      });
    }
    return result;
  }
};

// Audit Log Services
export const getAuditLogs = async (limitCount: number = 100): Promise<AuditLog[]> => {
  if (isConfigValid && AUDIT_LOG_REF) {
    const q = query(AUDIT_LOG_REF, orderBy('performedAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.slice(0, limitCount).map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as AuditLog));
  } else {
    // Demo mode
    return demoAuditLogs.slice(0, limitCount);
  }
};