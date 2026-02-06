import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Timestamp } from 'firebase/firestore';
import { X, Plus } from 'lucide-react';
import { EXPENSE_CATEGORIES, PAYMENT_METHODS, TEAM_MEMBERS } from '../constants';
import { addExpense, updateExpense } from '../services/firestore';
import type { NewExpense } from '../types';

const expenseSchema = z.object({
  amount: z.number().positive('Amount must be greater than 0'),
  category: z.enum([
    'Shop Groceries',
    'Shop Orders',
    'Withdrawals from Shop',
    'Purchase Orders',
    'Utilities',
    'Salaries/Wages',
    'Transportation',
    'Miscellaneous',
  ]),
  description: z.string().min(1, 'Description is required'),
  payerName: z.string().min(1, 'Payer name is required'),
  payeeName: z.string().optional(),
  paymentMethod: z.enum(['Cash', 'UPI', 'Bank Transfer', 'Card', 'Cheque']),
  transactionDate: z.string(),
  notes: z.string().optional(),
  enteredBy: z.string().min(1, 'Please select who is entering this'),
});

type ExpenseFormData = z.infer<typeof expenseSchema>;

interface AddExpenseFormProps {
  onSuccess: () => void;
  onCancel: () => void;
  initialData?: Partial<NewExpense> & { id?: string };
}

export default function AddExpenseForm({ onSuccess, onCancel, initialData }: AddExpenseFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isEditing = !!initialData?.id;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      amount: initialData?.amount || undefined,
      category: (initialData?.category as any) || 'Shop Groceries',
      description: initialData?.description || '',
      payerName: initialData?.payerName || '',
      payeeName: initialData?.payeeName || '',
      paymentMethod: (initialData?.paymentMethod as any) || 'Cash',
      transactionDate: initialData?.transactionDate 
        ? new Date(initialData.transactionDate.toDate()).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0],
      notes: initialData?.notes || '',
      enteredBy: initialData?.enteredBy || '',
    },
  });

  const onSubmit = async (data: ExpenseFormData) => {
    setLoading(true);
    setError('');

    try {
      const expenseData: NewExpense = {
        amount: data.amount,
        category: data.category,
        description: data.description,
        payerName: data.payerName,
        payeeName: data.payeeName || undefined,
        paymentMethod: data.paymentMethod,
        transactionDate: Timestamp.fromDate(new Date(data.transactionDate)),
        notes: data.notes || undefined,
        enteredBy: data.enteredBy,
      };

      if (isEditing && initialData?.id) {
        await updateExpense(initialData.id, expenseData, data.enteredBy);
      } else {
        await addExpense(expenseData, data.enteredBy);
      }

      onSuccess();
    } catch (err) {
      setError('Failed to save expense. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {isEditing ? 'Edit Expense' : 'Add New Expense'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Amount (₹) *</label>
            <input
              type="number"
              step="0.01"
              {...register('amount', { valueAsNumber: true })}
              className="input"
              placeholder="Enter amount"
            />
            {errors.amount && (
              <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
            )}
          </div>

          <div>
            <label className="label">Category *</label>
            <select {...register('category')} className="input">
              {EXPENSE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Description *</label>
            <input
              type="text"
              {...register('description')}
              className="input"
              placeholder="What was this expense for?"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Payer Name *</label>
              <input
                type="text"
                {...register('payerName')}
                className="input"
                placeholder="Who paid?"
              />
              {errors.payerName && (
                <p className="text-red-500 text-sm mt-1">{errors.payerName.message}</p>
              )}
            </div>

            <div>
              <label className="label">Payee/Vendor</label>
              <input
                type="text"
                {...register('payeeName')}
                className="input"
                placeholder="Paid to (optional)"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Payment Method *</label>
              <select {...register('paymentMethod')} className="input">
                {PAYMENT_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Date *</label>
              <input
                type="date"
                {...register('transactionDate')}
                className="input"
              />
            </div>
          </div>

          <div>
            <label className="label">Entered By *</label>
            <select {...register('enteredBy')} className="input">
              <option value="">Select team member</option>
              {TEAM_MEMBERS.map((member) => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))}
            </select>
            {errors.enteredBy && (
              <p className="text-red-500 text-sm mt-1">{errors.enteredBy.message}</p>
            )}
          </div>

          <div>
            <label className="label">Notes (Optional)</label>
            <textarea
              {...register('notes')}
              className="input h-20 resize-none"
              placeholder="Any additional information..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              ) : (
                <Plus size={18} />
              )}
              {isEditing ? 'Update' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}