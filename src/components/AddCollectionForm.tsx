import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Timestamp } from 'firebase/firestore';
import { X, Plus } from 'lucide-react';
import { COLLECTION_SOURCES, TEAM_MEMBERS } from '../constants';
import { addCollection, updateCollection } from '../services/firestore';
import type { NewCashCollection } from '../types';
import { getTodayString } from '../utils';

const collectionSchema = z.object({
  amount: z.number().positive('Amount must be greater than 0'),
  source: z.enum(['Achyutam Fruitam FrizBee', 'Achyutam Fruitam Satellite', 'Other']),
  sourceOther: z.string().optional(),
  collectorName: z.string().min(1, 'Collector name is required'),
  collectionDate: z.string(),
  notes: z.string().optional(),
  enteredBy: z.string().min(1, 'Please select who is entering this'),
});

type CollectionFormData = z.infer<typeof collectionSchema>;

interface AddCollectionFormProps {
  onSuccess: () => void;
  onCancel: () => void;
  initialData?: Partial<NewCashCollection> & { id?: string };
}

export default function AddCollectionForm({ onSuccess, onCancel, initialData }: AddCollectionFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isEditing = !!initialData?.id;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CollectionFormData>({
    resolver: zodResolver(collectionSchema),
    defaultValues: {
      amount: initialData?.amount || undefined,
      source: (initialData?.source as any) || 'Achyutam Fruitam FrizBee',
      sourceOther: initialData?.sourceOther || '',
      collectorName: initialData?.collectorName || '',
      collectionDate: initialData?.collectionDate 
        ? new Date(initialData.collectionDate.toDate()).toISOString().split('T')[0]
        : getTodayString(),
      notes: initialData?.notes || '',
      enteredBy: initialData?.enteredBy || '',
    },
  });

  const selectedSource = watch('source');

  const onSubmit = async (data: CollectionFormData) => {
    setLoading(true);
    setError('');

    try {
      const collectionData: NewCashCollection = {
        amount: data.amount,
        source: data.source,
        sourceOther: data.source === 'Other' ? data.sourceOther : undefined,
        collectorName: data.collectorName,
        collectionDate: Timestamp.fromDate(new Date(data.collectionDate)),
        notes: data.notes || undefined,
        enteredBy: data.enteredBy,
      };

      if (isEditing && initialData?.id) {
        await updateCollection(initialData.id, collectionData, data.enteredBy);
      } else {
        await addCollection(collectionData, data.enteredBy);
      }

      onSuccess();
    } catch (err) {
      setError('Failed to save collection. Please try again.');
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
            {isEditing ? 'Edit Collection' : 'Add New Collection'}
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
            <label className="label">Source *</label>
            <select {...register('source')} className="input">
              {COLLECTION_SOURCES.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </div>

          {selectedSource === 'Other' && (
            <div>
              <label className="label">Specify Source *</label>
              <input
                type="text"
                {...register('sourceOther')}
                className="input"
                placeholder="Enter source name"
              />
            </div>
          )}

          <div>
            <label className="label">Collector Name *</label>
            <input
              type="text"
              {...register('collectorName')}
              className="input"
              placeholder="Who collected this?"
            />
            {errors.collectorName && (
              <p className="text-red-500 text-sm mt-1">{errors.collectorName.message}</p>
            )}
          </div>

          <div>
            <label className="label">Date *</label>
            <input
              type="date"
              {...register('collectionDate')}
              className="input"
            />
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