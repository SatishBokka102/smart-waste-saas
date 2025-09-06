import React, { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DashboardPage = ({ user }) => {
  const [activeTab, setActiveTab] = useState(user?.userType === 'admin' ? 'admin' : 'citizen');
  const [pickupRequests, setPickupRequests] = useState([]);

  useEffect(() => {
    // Load pickup requests from localStorage
    const requests = JSON.parse(localStorage.getItem('pickupRequests') || '[]');
    setPickupRequests(requests);
  }, []);

  // Mock data for charts
  const monthlyData = [
    { month: 'Jan', recycled: 45, reused: 20, waste: 15 },
    { month: 'Feb', recycled: 52, reused: 25, waste: 18 },
    { month: 'Mar', recycled: 48, reused: 30, waste: 12 },
    { month: 'Apr', recycled: 61, reused: 35, waste: 20 },
    { month: 'May', recycled: 55, reused: 28, waste: 16 },
    { month: 'Jun', recycled: 67, reused: 40, waste: 22 }
  ];

  const wasteCategories = [
    { name: 'Recyclable', value: 45, color: '#10B981' },
    { name: 'Reusable', value: 30, color: '#3B82F6' },
    { name: 'Organic', value: 15, color: '#F59E0B' },
    { name: 'Hazardous', value: 10, color: '#EF4444' }
  ];

  const ecoPointsHistory = [
    { date: '2024-01-01', points: 100 },
    { date: '2024-02-01', points: 150 },
    { date: '2024-03-01', points: 200 },
    { date: '2024-04-01', points: 280 },
    { date: '2024-05-01', points: 320 },
    { date: '2024-06-01', points: user?.ecoPoints || 350 }
  ];

  const CitizenDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Eco Points', value: user?.ecoPoints || 350, icon: '🌱', color: 'green' },
          { label: 'Items Reported', value: pickupRequests.filter(r => r.userId === user?.id).length || 12, icon: '📸', color: 'blue' },
          { label: 'CO₂ Saved', value: '24.5 kg', icon: '🌍', color: 'emerald' },
          { label: 'Rank', value: '#47', icon: '🏆', color: 'yellow' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Eco Points Trend */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Eco Points Progress</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={ecoPointsHistory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short' })} />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="points" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Waste Categories */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Waste Categories</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={wasteCategories}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {wasteCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Pickup Requests</h3>
        <div className="space-y-4">
          {pickupRequests
            .filter(request => request.userId === user?.id)
            .slice(0, 5)
            .map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600">📦</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{request.classification?.item || 'Unknown Item'}</p>
                    <p className="text-sm text-gray-600">{request.address}, {request.city}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    request.status === 'collected' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {request.status}
                  </span>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(request.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          {pickupRequests.filter(request => request.userId === user?.id).length === 0 && (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📋</div>
              <p className="text-gray-600">No pickup requests yet. Start by reporting some waste!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const AdminDashboard = () => (
    <div className="space-y-6">
      {/* Admin Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Requests', value: pickupRequests.length || 24, icon: '📋', color: 'blue' },
          { label: 'Pending', value: pickupRequests.filter(r => r.status === 'pending').length || 8, icon: '⏳', color: 'yellow' },
          { label: 'Completed', value: pickupRequests.filter(r => r.status === 'collected').length || 16, icon: '✅', color: 'green' },
          { label: 'Active Users', value: '1,247', icon: '👥', color: 'purple' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Monthly Collection Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="recycled" fill="#10B981" name="Recycled" />
              <Bar dataKey="reused" fill="#3B82F6" name="Reused" />
              <Bar dataKey="waste" fill="#EF4444" name="Waste" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Waste Distribution */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Waste Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={wasteCategories}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {wasteCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pickup Requests Management */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Pickup Requests</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4">ID</th>
                <th className="text-left py-3 px-4">Item</th>
                <th className="text-left py-3 px-4">Location</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pickupRequests.slice(0, 10).map((request) => (
                <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">#{request.id.toString().slice(-4)}</td>
                  <td className="py-3 px-4">{request.classification?.item || 'Unknown'}</td>
                  <td className="py-3 px-4">{request.city}</td>
                  <td className="py-3 px-4">{new Date(request.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      request.status === 'collected' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-blue-600 hover:text-blue-800 text-sm">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pickupRequests.length === 0 && (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📋</div>
              <p className="text-gray-600">No pickup requests yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            {activeTab === 'citizen' ? 'Track your environmental impact' : 'Manage waste collection operations'}
          </p>
        </div>

        {/* Tab Switcher for Admin Users */}
        {user?.userType === 'admin' && (
          <div className="bg-gray-100 rounded-lg p-1">
            {[
              { id: 'citizen', label: 'Citizen View', icon: '👤' },
              { id: 'admin', label: 'Admin View', icon: '🏛️' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-green-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {activeTab === 'citizen' ? <CitizenDashboard /> : <AdminDashboard />}
    </div>
  );
};

export default DashboardPage;