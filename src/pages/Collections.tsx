import { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import AddCollectionForm from '../components/AddCollectionForm';
import CollectionList from '../components/CollectionList';
import { getCollections, deleteCollection } from '../services/firestore';
import type { CashCollection } from '../types';
import { formatCurrency } from '../utils';

export default function Collections() {
  const [showForm, setShowForm] = useState(false);
  const [collections, setCollections] = useState<CashCollection[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCollection, setEditingCollection] = useState<CashCollection | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSource, setFilterSource] = useState<string>('');

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = async () => {
    try {
      const data = await getCollections();
      setCollections(data);
    } catch (error) {
      console.error('Error loading collections:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = () => {
    setShowForm(false);
    setEditingCollection(null);
    loadCollections();
  };

  const handleEdit = (collection: CashCollection) => {
    setEditingCollection(collection);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      // For demo purposes, using a default user
      await deleteCollection(id, 'Demo User');
      loadCollections();
    } catch (error) {
      console.error('Error deleting collection:', error);
    }
  };

  const filteredCollections = collections.filter((collection) => {
    const matchesSearch = 
      collection.collectorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      collection.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (collection.source === 'Other' && collection.sourceOther?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSource = !filterSource || collection.source === filterSource;
    
    return matchesSearch && matchesSource;
  });

  const totalAmount = filteredCollections.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cash Collections</h1>
          <p className="text-gray-500 text-sm mt-1">
            Total: <span className="font-semibold text-green-600">{formatCurrency(totalAmount)}</span>
          </p>
        </div>
        <button
          onClick={() => {
            setEditingCollection(null);
            setShowForm(true);
          }}
          className="btn-primary flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Add Collection
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by collector or notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="input sm:w-48"
          >
            <option value="">All Sources</option>
            <option value="Achyutam Fruitam FrizBee">Achyutam Fruitam FrizBee</option>
            <option value="Achyutam Fruitam Satellite">Achyutam Fruitam Satellite</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      )}

      {/* Collections List */}
      {!loading && (
        <CollectionList
          collections={filteredCollections}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Add/Edit Form Modal */}
      {showForm && (
        <AddCollectionForm
          onSuccess={handleSuccess}
          onCancel={() => {
            setShowForm(false);
            setEditingCollection(null);
          }}
          initialData={editingCollection || undefined}
        />
      )}
    </div>
  );
}