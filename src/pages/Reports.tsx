import { Download } from 'lucide-react';

export default function Reports() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Reports & Exports</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Export Collections</h2>
          <p className="text-gray-500 text-sm mb-4">Download all cash collection data as CSV</p>
          <button className="btn-secondary flex items-center gap-2" disabled>
            <Download size={18} />
            Export CSV
          </button>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Export Expenses</h2>
          <p className="text-gray-500 text-sm mb-4">Download all expense data as CSV</p>
          <button className="btn-secondary flex items-center gap-2" disabled>
            <Download size={18} />
            Export CSV
          </button>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Combined Report</h2>
          <p className="text-gray-500 text-sm mb-4">Download combined transactions as CSV</p>
          <button className="btn-secondary flex items-center gap-2" disabled>
            <Download size={18} />
            Export CSV
          </button>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Cash Flow Report</h2>
          <p className="text-gray-500 text-sm mb-4">View detailed cash flow analysis</p>
          <button className="btn-secondary" disabled>
            View Report
          </button>
        </div>
      </div>
    </div>
  );
}