import { useState } from 'react';
import { MapPin, Calendar, AlertTriangle, CheckCircle, Users } from 'lucide-react';
import type { Hotspot, UserRole } from '../types';

interface HotspotsTableProps {
  hotspots: Hotspot[];
  showActions?: boolean;
  userRole?: UserRole;
}

export const HotspotsTable = ({ hotspots, showActions = false, userRole }: HotspotsTableProps) => {
  const [deployingId, setDeployingId] = useState<string | null>(null);

  const handleDeploy = (hotspotId: string) => {
    setDeployingId(hotspotId);
    setTimeout(() => {
      alert('Team deployment initiated successfully!');
      setDeployingId(null);
    }, 1500);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'text-red-400 bg-red-900/20 border-red-800';
      case 'Medium':
        return 'text-yellow-400 bg-yellow-900/20 border-yellow-800';
      case 'Low':
        return 'text-green-400 bg-green-900/20 border-green-800';
      default:
        return 'text-slate-400 bg-slate-900/20 border-slate-800';
    }
  };

  if (hotspots.length === 0) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <p className="text-slate-400">No hotspots found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Location</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Fraud Type</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Risk Score</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Severity</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Confidence</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Detected</th>
            {showActions && <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Action</th>}
          </tr>
        </thead>
        <tbody>
          {hotspots.map((hotspot) => (
            <tr
              key={hotspot.id}
              className="border-b border-slate-800/50 hover:bg-slate-800/30 transition"
            >
              <td className="py-4 px-4">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">{hotspot.locationName}</p>
                    <p className="text-sm text-slate-400">{hotspot.city}, {hotspot.state}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-slate-300">{hotspot.fraudType}</span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <div className="w-full max-w-[100px] h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        hotspot.riskScore >= 80
                          ? 'bg-red-500'
                          : hotspot.riskScore >= 60
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${hotspot.riskScore}%` }}
                    />
                  </div>
                  <span className="text-white font-medium text-sm">{hotspot.riskScore.toFixed(1)}</span>
                </div>
              </td>
              <td className="py-4 px-4">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(
                    hotspot.severity
                  )}`}
                >
                  <AlertTriangle className="w-3 h-3" />
                  {hotspot.severity}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-slate-300">{hotspot.confidenceScore.toFixed(1)}%</span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-1 text-slate-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  {new Date(hotspot.predictedAt).toLocaleDateString()}
                </div>
              </td>
              {showActions && userRole === 'LEA' && (
                <td className="py-4 px-4">
                  <button
                    onClick={() => handleDeploy(hotspot.id)}
                    disabled={deployingId === hotspot.id}
                    className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white text-sm font-medium rounded-lg transition"
                  >
                    {deployingId === hotspot.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Deploying...
                      </>
                    ) : (
                      <>
                        <Users className="w-4 h-4" />
                        Deploy Team
                      </>
                    )}
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
