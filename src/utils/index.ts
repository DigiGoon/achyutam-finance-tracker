import { format } from 'date-fns';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (date: Date | { toDate(): Date }): string => {
  const d = typeof date === 'object' && 'toDate' in date ? date.toDate() : date;
  return format(d, 'dd-MM-yyyy');
};

export const formatDateTime = (date: Date | { toDate(): Date }): string => {
  const d = typeof date === 'object' && 'toDate' in date ? date.toDate() : date;
  return format(d, 'dd-MM-yyyy HH:mm');
};

export const getTodayString = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};

export const exportToCSV = (data: Record<string, unknown>[], filename: string): void => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (value === null || value === undefined) return '';
        const stringValue = String(value);
        // Escape quotes and wrap in quotes if contains comma
        if (stringValue.includes(',') || stringValue.includes('"')) {
          return `"${stringValue.replace(/"/g, '""')}"`;
        }
        return stringValue;
      }).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};