import { useState } from 'react';
import { Edit2, Trash2, Calendar, User, CreditCard, Receipt } from 'lucide-react';
import type { Expense } from '../types';
import { formatCurrency, formatDate } from '../utils';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

// Category colors
const categoryColors: Record<string, string> = {
  'Shop Groceries': 'bg-orange-100 text-orange-700',
  'Shop Orders': 'bg-purple-100 text-purple-700',
  'Withdrawals from Shop': 'bg-yellow-100 text-yellow-700',
  'Purchase Orders': 'bg-indigo-100 text-indigo-700',
  'Utilities': 'bg-cyan-100 text-cyan-700',
  'Salaries/Wages': 'bg-pink-100 text-pink-700',
  'Transportation': 'bg-teal-100 text-teal-700',
  'Miscellaneous': 'bg-gray-100 text-gray-700',
};

export default function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setDeletingId(id);
      onDelete(id);
      setDeletingId(null);
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="card text-center py-12">
        <Receipt size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500">No expenses recorded yet</p>
        <p className="text-gray-400 text-sm mt-1">Click "Add Expense" to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="card hover:shadow-lg transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-red-600">
                  {formatCurrency(expense.amount)}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${categoryColors[expense.category] || 'bg-gray-100 text-gray-700'}`}>
                  {expense.category}
                </span>
              </div>

              <p className="text-gray-900 font-medium mb-2">{expense.description}</p>

              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                <div className="flex items-center gap-1">
                  <User size={14} />
                  <span>Paid by: {expense.payerName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{formatDate(expense.transactionDate)}</span>
                </div>
                {expense.payeeName && (
                  <div className="flex items-center gap-1 col-span-2">
                    <CreditCard size={14} />
                    <span>Paid to: {expense.payeeName}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <CreditCard size={14} />
                  <span>{expense.paymentMethod}</span>
                </div>
              </div>

              {expense.notes && (
                <p className="text-sm text-gray-500 bg-gray-50 p-2 rounded">
                  {expense.notes}
                </p>
              )}

              <p className="text-xs text-gray-400 mt-2">
                Entered by: {expense.enteredBy}
              </p>
            </div>

            <div className="flex gap-1 ml-4">
              <button
                onClick={() => onEdit(expense)}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(expense.id)}
                disabled={deletingId === expense.id}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}