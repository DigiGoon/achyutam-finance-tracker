export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <span className="text-sm text-gray-500">
          {new Date().toLocaleDateString('en-IN', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <p className="text-green-100 text-sm font-medium">Current Cash Balance</p>
          <p className="text-3xl font-bold mt-1">₹0.00</p>
        </div>

        <div className="card">
          <p className="text-gray-500 text-sm font-medium">Today's Collections</p>
          <p className="text-2xl font-bold text-green-600 mt-1">₹0.00</p>
        </div>

        <div className="card">
          <p className="text-gray-500 text-sm font-medium">Today's Expenses</p>
          <p className="text-2xl font-bold text-red-600 mt-1">₹0.00</p>
        </div>

        <div className="card">
          <p className="text-gray-500 text-sm font-medium">Net Position</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">₹0.00</p>
        </div>
      </div>

      {/* Placeholder for charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <p className="text-gray-500 text-center py-8">No recent transactions</p>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Expense Breakdown</h2>
          <p className="text-gray-500 text-center py-8">No data available</p>
        </div>
      </div>
    </div>
  );
}