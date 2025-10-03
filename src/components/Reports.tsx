import { FileText, Download, Calendar, TrendingUp, Shield, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { mockHotspots, mockInterventions, mockBlockedTransactions } from '../utils/mockData';

export const Reports = () => {
  const { user } = useAuth();

  const monthlyData = [
    { month: 'May', hotspots: 12, interventions: 8, blocked: 15 },
    { month: 'Jun', hotspots: 15, interventions: 11, blocked: 18 },
    { month: 'Jul', hotspots: 10, interventions: 7, blocked: 12 },
    { month: 'Aug', hotspots: 9, interventions: 6, blocked: 10 },
    { month: 'Sep', hotspots: 7, interventions: 5, blocked: 8 },
    { month: 'Oct', hotspots: 8, interventions: 2, blocked: 3 },
  ];

  const fraudTypeData = [
    { type: 'ATM Skimming', count: 2 },
    { type: 'Phishing', count: 1 },
    { type: 'UPI Fraud', count: 1 },
    { type: 'Call Center', count: 1 },
    { type: 'Investment Scam', count: 1 },
    { type: 'Credit Card', count: 1 },
    { type: 'Shopping Scam', count: 1 },
  ];

  const handleExportPDF = () => {
    alert('PDF export functionality would be implemented here using a library like jsPDF');
  };

  const handleExportCSV = () => {
    const data = mockHotspots.map(h => ({
      Location: h.locationName,
      City: h.city,
      State: h.state,
      FraudType: h.fraudType,
      RiskScore: h.riskScore,
      Severity: h.severity,
      Date: new Date(h.predictedAt).toLocaleDateString(),
    }));

    const csv = [
      Object.keys(data[0]).join(','),
      ...data.map(row => Object.values(row).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fraud-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getReportContent = () => {
    switch (user?.role) {
      case 'LEA':
        return {
          title: 'Law Enforcement Reports',
          description: 'Intervention logs and fraud trend analysis',
          stats: [
            { label: 'Total Interventions', value: mockInterventions.length, icon: Users },
            { label: 'Active Cases', value: mockInterventions.filter(i => i.status !== 'completed').length, icon: Shield },
            { label: 'Success Rate', value: '87%', icon: TrendingUp },
          ],
        };
      case 'FI':
        return {
          title: 'Financial Institution Reports',
          description: 'Transaction blocks and recovery metrics',
          stats: [
            { label: 'Blocked Transactions', value: mockBlockedTransactions.length, icon: Shield },
            { label: 'Funds Protected', value: `₹${(mockBlockedTransactions.reduce((sum, t) => sum + t.amount, 0) / 100000).toFixed(1)}L`, icon: TrendingUp },
            { label: 'Response Time', value: '12 min', icon: Calendar },
          ],
        };
      case 'I4C':
        return {
          title: 'I4C Analytics Dashboard',
          description: 'National overview and inter-agency coordination',
          stats: [
            { label: 'Active Hotspots', value: mockHotspots.filter(h => h.isActive).length, icon: Shield },
            { label: 'Total Cases', value: '284', icon: FileText },
            { label: 'Agencies Coordinated', value: '127', icon: Users },
          ],
        };
      default:
        return {
          title: 'Reports & Analytics',
          description: 'Comprehensive fraud analytics',
          stats: [],
        };
    }
  };

  const content = getReportContent();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {content.title}
          </h2>
          <p className="text-slate-400">{content.description}</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {content.stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <Icon className="w-8 h-8 text-blue-500 mb-3" />
              <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-white">6-Month Trend Analysis</h3>
            <p className="text-sm text-slate-400">Comparative view of fraud activity and responses</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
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
            <Legend />
            <Line type="monotone" dataKey="hotspots" stroke="#ef4444" strokeWidth={2} name="Hotspots Detected" />
            <Line type="monotone" dataKey="interventions" stroke="#3b82f6" strokeWidth={2} name="LEA Interventions" />
            <Line type="monotone" dataKey="blocked" stroke="#10b981" strokeWidth={2} name="FI Blocks" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-white">Fraud Type Distribution</h3>
            <p className="text-sm text-slate-400">Current period breakdown</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={fraudTypeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="type" stroke="#94a3b8" style={{ fontSize: 11 }} angle={-45} textAnchor="end" height={100} />
            <YAxis stroke="#94a3b8" style={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-6 h-6 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-white">Recent Activity Log</h3>
            <p className="text-sm text-slate-400">Last 10 significant events</p>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { time: '2h ago', event: 'High-risk hotspot detected in Andheri West', type: 'detection' },
            { time: '4h ago', event: 'LEA team deployed to Park Street location', type: 'intervention' },
            { time: '5h ago', event: 'Transaction blocked - ₹50,000 saved', type: 'block' },
            { time: '8h ago', event: 'Fraud case successfully resolved in Bengaluru', type: 'resolution' },
            { time: '12h ago', event: 'New phishing campaign alert broadcast', type: 'alert' },
            { time: '1d ago', event: 'Monthly security training completed', type: 'training' },
            { time: '1d ago', event: 'System backup completed successfully', type: 'system' },
            { time: '2d ago', event: 'Inter-agency coordination meeting held', type: 'meeting' },
            { time: '2d ago', event: '4 arrests made in UPI fraud case', type: 'resolution' },
            { time: '3d ago', event: 'Database optimization performed', type: 'system' },
          ].map((log, index) => (
            <div key={index} className="flex items-center gap-4 p-3 bg-slate-800/30 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-white text-sm">{log.event}</p>
              </div>
              <span className="text-xs text-slate-400">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
