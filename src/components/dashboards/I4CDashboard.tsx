import { useState } from 'react';
import { Globe, Shield, Users, AlertTriangle, TrendingUp, Megaphone, FileText } from 'lucide-react';
import { StatCard } from '../StatCard';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { mockHotspots, mockInterventions, mockBlockedTransactions } from '../../utils/mockData';

export const I4CDashboard = () => {
  const [broadcastForm, setBroadcastForm] = useState({
    title: '',
    message: '',
    targetRoles: [] as string[],
    priority: 'Medium',
  });
  const [sending, setSending] = useState(false);

  const activeHotspots = mockHotspots.filter(h => h.isActive).length;
  const totalInterventions = mockInterventions.length;
  const blockedTransactions = mockBlockedTransactions.length;
  const fundsProtected = mockBlockedTransactions.reduce((sum, t) => sum + t.amount, 0);

  const fraudByType = [
    { name: 'ATM Skimming', value: 2, color: '#ef4444' },
    { name: 'Phishing', value: 1, color: '#f59e0b' },
    { name: 'UPI Fraud', value: 1, color: '#3b82f6' },
    { name: 'Call Center', value: 1, color: '#8b5cf6' },
    { name: 'Investment Scam', value: 1, color: '#ec4899' },
    { name: 'Others', value: 2, color: '#6b7280' },
  ];

  const stateData = [
    { state: 'Maharashtra', hotspots: 2 },
    { state: 'Delhi', hotspots: 1 },
    { state: 'Karnataka', hotspots: 1 },
    { state: 'West Bengal', hotspots: 1 },
    { state: 'Telangana', hotspots: 1 },
    { state: 'Tamil Nadu', hotspots: 1 },
    { state: 'Gujarat', hotspots: 1 },
  ];

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (broadcastForm.targetRoles.length === 0) {
      alert('Please select at least one target role');
      return;
    }

    setSending(true);
    setTimeout(() => {
      alert('Broadcast sent successfully to all selected agencies!');
      setBroadcastForm({
        title: '',
        message: '',
        targetRoles: [],
        priority: 'Medium',
      });
      setSending(false);
    }, 1500);
  };

  const toggleRole = (role: string) => {
    setBroadcastForm(prev => ({
      ...prev,
      targetRoles: prev.targetRoles.includes(role)
        ? prev.targetRoles.filter(r => r !== role)
        : [...prev.targetRoles, role],
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          I4C Command Center
        </h2>
        <p className="text-slate-400">
          National cyber-fraud coordination and oversight
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Hotspots"
          value={activeHotspots}
          icon={Globe}
          trend={{ value: 12, isPositive: false }}
          color="red"
        />
        <StatCard
          title="LEA Interventions"
          value={totalInterventions}
          icon={Shield}
          trend={{ value: 8, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="FI Blocks"
          value={blockedTransactions}
          icon={Users}
          color="green"
        />
        <StatCard
          title="Funds Protected"
          value={`₹${(fundsProtected / 10000000).toFixed(1)}Cr`}
          icon={TrendingUp}
          trend={{ value: 15, isPositive: true }}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-blue-500" />
            <div>
              <h3 className="text-lg font-semibold text-white">Fraud Distribution by Type</h3>
              <p className="text-sm text-slate-400">Current active cases</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={fraudByType}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {fraudByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-blue-500" />
            <div>
              <h3 className="text-lg font-semibold text-white">Hotspots by State</h3>
              <p className="text-sm text-slate-400">Geographic distribution</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stateData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#94a3b8" style={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="state" stroke="#94a3b8" style={{ fontSize: 11 }} width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="hotspots" fill="#3b82f6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Megaphone className="w-6 h-6 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-white">Broadcast Alert</h3>
            <p className="text-sm text-slate-400">Send notifications to LEA and FI agencies</p>
          </div>
        </div>

        <form onSubmit={handleBroadcast} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Alert Title
              </label>
              <input
                type="text"
                value={broadcastForm.title}
                onChange={(e) => setBroadcastForm({ ...broadcastForm, title: e.target.value })}
                required
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Enter alert title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Priority Level
              </label>
              <select
                value={broadcastForm.priority}
                onChange={(e) => setBroadcastForm({ ...broadcastForm, priority: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Message
            </label>
            <textarea
              value={broadcastForm.message}
              onChange={(e) => setBroadcastForm({ ...broadcastForm, message: e.target.value })}
              required
              rows={4}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              placeholder="Enter alert message"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Target Agencies
            </label>
            <div className="flex flex-wrap gap-3">
              {['LEA', 'FI', 'I4C'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => toggleRole(role)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    broadcastForm.targetRoles.includes(role)
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={sending}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white font-medium rounded-lg transition"
          >
            {sending ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Megaphone className="w-5 h-5" />
                Send Broadcast
              </>
            )}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <FileText className="w-8 h-8 text-blue-500 mb-3" />
          <p className="text-slate-400 text-sm mb-2">Total Cases Handled</p>
          <p className="text-3xl font-bold text-white mb-1">284</p>
          <p className="text-green-400 text-sm">↑ 12% this quarter</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <Shield className="w-8 h-8 text-green-500 mb-3" />
          <p className="text-slate-400 text-sm mb-2">Success Rate</p>
          <p className="text-3xl font-bold text-white mb-1">89%</p>
          <p className="text-green-400 text-sm">↑ 4% improvement</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <Users className="w-8 h-8 text-purple-500 mb-3" />
          <p className="text-slate-400 text-sm mb-2">Active Agencies</p>
          <p className="text-3xl font-bold text-white mb-1">127</p>
          <p className="text-blue-400 text-sm">Across India</p>
        </div>
      </div>
    </div>
  );
};
