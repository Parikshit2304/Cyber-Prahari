import { useState } from 'react';
import { Shield, DollarSign, Ban, TrendingUp, Building2, CreditCard } from 'lucide-react';
import { StatCard } from '../StatCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { mockHotspots, mockBlockedTransactions } from '../../utils/mockData';

export const FIDashboard = () => {
  const [blocking, setBlocking] = useState<string | null>(null);

  const highRiskAtms = mockHotspots.filter(h => h.fraudType.includes('ATM') && h.riskScore > 70);
  const totalBlocked = mockBlockedTransactions.reduce((sum, t) => sum + t.amount, 0);
  const blockedToday = mockBlockedTransactions.filter(
    t => new Date(t.blockedAt).toDateString() === new Date().toDateString()
  ).length;

  const handleBlockTransaction = (location: string) => {
    setBlocking(location);
    setTimeout(() => {
      alert(`Transaction blocked successfully at ${location}`);
      setBlocking(null);
    }, 1500);
  };

  const fraudTrendData = [
    { month: 'May', cases: 45, amount: 3.2 },
    { month: 'Jun', cases: 52, amount: 4.1 },
    { month: 'Jul', cases: 48, amount: 3.8 },
    { month: 'Aug', cases: 39, amount: 2.9 },
    { month: 'Sep', cases: 35, amount: 2.5 },
    { month: 'Oct', cases: 28, amount: 1.8 },
  ];

  const topRiskLocations = [
    { location: 'Andheri West', transactions: 24, amount: 1.2 },
    { location: 'Park Street', transactions: 18, amount: 0.9 },
    { location: 'Kothrud', transactions: 15, amount: 0.7 },
    { location: 'Connaught Place', transactions: 12, amount: 0.6 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Financial Institution Dashboard
        </h2>
        <p className="text-slate-400">
          Monitor suspicious transactions and protect customer accounts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="High-Risk Locations"
          value={highRiskAtms.length}
          icon={Building2}
          color="red"
        />
        <StatCard
          title="Blocked Today"
          value={blockedToday}
          icon={Ban}
          trend={{ value: 8, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Total Blocked"
          value={mockBlockedTransactions.length}
          icon={Shield}
          color="green"
        />
        <StatCard
          title="Funds Protected"
          value={`₹${(totalBlocked / 100000).toFixed(1)}L`}
          icon={DollarSign}
          trend={{ value: 15, isPositive: true }}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Fraud Trend Analysis</h3>
              <p className="text-sm text-slate-400">Last 6 months</p>
            </div>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={fraudTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" style={{ fontSize: 12 }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Line type="monotone" dataKey="cases" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Top Risk Locations</h3>
              <p className="text-sm text-slate-400">Suspicious activity by location</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topRiskLocations}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="location" stroke="#94a3b8" style={{ fontSize: 11 }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="transactions" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <CreditCard className="w-6 h-6 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-white">High-Risk ATMs & Branches</h3>
            <p className="text-sm text-slate-400">Locations requiring immediate attention</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Location</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Fraud Type</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Risk Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {highRiskAtms.slice(0, 5).map((hotspot) => (
                <tr key={hotspot.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition">
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-white font-medium">{hotspot.locationName}</p>
                      <p className="text-sm text-slate-400">{hotspot.city}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-300">{hotspot.fraudType}</span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500"
                          style={{ width: `${hotspot.riskScore}%` }}
                        />
                      </div>
                      <span className="text-white font-medium text-sm">{hotspot.riskScore.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-900/20 text-yellow-400 border border-yellow-800">
                      Monitoring
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => handleBlockTransaction(hotspot.locationName)}
                      disabled={blocking === hotspot.locationName}
                      className="flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 disabled:bg-slate-700 text-white text-sm font-medium rounded-lg transition"
                    >
                      {blocking === hotspot.locationName ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Blocking...
                        </>
                      ) : (
                        <>
                          <Ban className="w-4 h-4" />
                          Block Transactions
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <p className="text-slate-400 text-sm mb-2">Avg Response Time</p>
          <p className="text-3xl font-bold text-white mb-1">12 min</p>
          <p className="text-green-400 text-sm">↓ 8% faster</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <p className="text-slate-400 text-sm mb-2">False Positive Rate</p>
          <p className="text-3xl font-bold text-white mb-1">4.2%</p>
          <p className="text-green-400 text-sm">↓ 1.5% improvement</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <p className="text-slate-400 text-sm mb-2">Customer Alerts Sent</p>
          <p className="text-3xl font-bold text-white mb-1">156</p>
          <p className="text-blue-400 text-sm">This week</p>
        </div>
      </div>
    </div>
  );
};
