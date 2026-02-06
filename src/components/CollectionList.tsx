import { useState } from 'react';
import { Edit2, Trash2, Calendar, User, Wallet } from 'lucide-react';
import type { CashCollection } from '../types';
import { formatCurrency, formatDate } from '../utils';

interface CollectionListProps {
  collections: CashCollection[];
  onEdit: (collection: CashCollection) => void;
  onDelete: (id: string) => void;
}

export default function CollectionList({ collections, onEdit, onDelete }: CollectionListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this collection?')) {
      setDeletingId(id);
      onDelete(id);
      setDeletingId(null);
    }
  };

  if (collections.length === 0) {
    return (
      <div className="card text-center py-12">
        <Wallet size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500">No collections recorded yet</p>
        <p className="text-gray-400 text-sm mt-1">Click "Add Collection" to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {collections.map((collection) => (
        <div
          key={collection.id}
          className="card hover:shadow-lg transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-green-600">
                  {formatCurrency(collection.amount)}
                </span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                  {collection.source === 'Other' && collection.sourceOther 
                    ? collection.sourceOther 
                    : collection.source}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                <div className="flex items-center gap-1">
                  <User size={14} />
                  <span>{collection.collectorName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{formatDate(collection.collectionDate)}</span>
                </div>
              </div>

              {collection.notes && (
                <p className="text-sm text-gray-500 bg-gray-50 p-2 rounded">
                  {collection.notes}
                </p>
              )}

              <p className="text-xs text-gray-400 mt-2">
                Entered by: {collection.enteredBy}
              </p>
            </div>

            <div className="flex gap-1 ml-4">
              <button
                onClick={() => onEdit(collection)}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(collection.id)}
                disabled={deletingId === collection.id}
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