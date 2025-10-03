import { useState } from 'react';
import { MapPin, AlertTriangle, Users, CheckCircle, TrendingUp } from 'lucide-react';
import { StatCard } from '../StatCard';
import { HotspotsTable } from '../HotspotsTable';
import { mockHotspots, mockInterventions } from '../../utils/mockData';

export const LEADashboard = () => {
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');

  const activeHotspots = mockHotspots.filter(h => h.isActive);
  const highSeverityHotspots = activeHotspots.filter(h => h.severity === 'High');
  const deployedInterventions = mockInterventions.filter(i => i.status === 'deployed');
  const completedInterventions = mockInterventions.filter(i => i.status === 'completed');

  const cities = Array.from(new Set(mockHotspots.map(h => h.city)));

  const filteredHotspots = activeHotspots.filter(hotspot => {
    if (selectedSeverity !== 'all' && hotspot.severity !== selectedSeverity) return false;
    if (selectedCity !== 'all' && hotspot.city !== selectedCity) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          LEA Command Center
        </h2>
        <p className="text-slate-400">
          Monitor fraud hotspots and coordinate intervention teams
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Hotspots"
          value={activeHotspots.length}
          icon={MapPin}
          trend={{ value: 12, isPositive: false }}
          color="red"
        />
        <StatCard
          title="High Priority"
          value={highSeverityHotspots.length}
          icon={AlertTriangle}
          color="yellow"
        />
        <StatCard
          title="Teams Deployed"
          value={deployedInterventions.length}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Cases Resolved"
          value={completedInterventions.length}
          icon={CheckCircle}
          trend={{ value: 8, isPositive: true }}
          color="green"
        />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">
              Fraud Hotspots
            </h3>
            <p className="text-sm text-slate-400">
              Real-time prediction and intervention management
            </p>
          </div>

          <div className="flex gap-3">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="all">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>

            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="all">All Severities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <HotspotsTable hotspots={filteredHotspots} showActions userRole="LEA" />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Stats</h3>
            <p className="text-sm text-slate-400">Performance metrics for this month</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 p-4 rounded-lg">
            <p className="text-slate-400 text-sm mb-1">Response Time</p>
            <p className="text-2xl font-bold text-white">18 min</p>
            <p className="text-green-400 text-sm mt-1">↓ 12% faster</p>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-lg">
            <p className="text-slate-400 text-sm mb-1">Success Rate</p>
            <p className="text-2xl font-bold text-white">87%</p>
            <p className="text-green-400 text-sm mt-1">↑ 5% improvement</p>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-lg">
            <p className="text-slate-400 text-sm mb-1">Funds Saved</p>
            <p className="text-2xl font-bold text-white">₹2.4 Cr</p>
            <p className="text-green-400 text-sm mt-1">↑ 15% increase</p>
          </div>
        </div>
      </div>
    </div>
  );
};
