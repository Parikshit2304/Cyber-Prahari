import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { mockHotspots } from '../utils/mockData';

export const Heatmap = () => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([20.5937, 78.9629], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const getMarkerColor = (severity: string) => {
      switch (severity) {
        case 'High':
          return '#ef4444';
        case 'Medium':
          return '#f59e0b';
        case 'Low':
          return '#10b981';
        default:
          return '#6b7280';
      }
    };

    const getMarkerSize = (riskScore: number) => {
      if (riskScore >= 80) return 16;
      if (riskScore >= 60) return 12;
      return 8;
    };

    mockHotspots.forEach((hotspot) => {
      const color = getMarkerColor(hotspot.severity);
      const size = getMarkerSize(hotspot.riskScore);

      const circleMarker = L.circleMarker([hotspot.latitude, hotspot.longitude], {
        radius: size,
        fillColor: color,
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.7,
      }).addTo(map);

      const popupContent = `
        <div style="min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #1e293b;">
            ${hotspot.locationName}
          </h3>
          <div style="font-size: 12px; color: #475569; line-height: 1.6;">
            <p style="margin: 4px 0;"><strong>City:</strong> ${hotspot.city}, ${hotspot.state}</p>
            <p style="margin: 4px 0;"><strong>Fraud Type:</strong> ${hotspot.fraudType}</p>
            <p style="margin: 4px 0;"><strong>Risk Score:</strong> ${hotspot.riskScore.toFixed(1)}/100</p>
            <p style="margin: 4px 0;"><strong>Confidence:</strong> ${hotspot.confidenceScore.toFixed(1)}%</p>
            <p style="margin: 4px 0;">
              <strong>Severity:</strong>
              <span style="display: inline-block; padding: 2px 8px; border-radius: 4px; background-color: ${color}20; color: ${color}; font-weight: 600; margin-left: 4px;">
                ${hotspot.severity}
              </span>
            </p>
          </div>
        </div>
      `;

      circleMarker.bindPopup(popupContent);
    });

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Fraud Hotspot Heatmap
        </h2>
        <p className="text-slate-400">
          Geographic visualization of predicted fraud hotspots across India
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <span className="text-sm text-slate-300">High Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
              <span className="text-sm text-slate-300">Medium Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-sm text-slate-300">Low Risk</span>
            </div>
          </div>
        </div>

        <div
          ref={mapContainerRef}
          className="w-full h-[600px] rounded-lg overflow-hidden border border-slate-800"
        />

        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400">
            Click on markers to view detailed information about each hotspot. Marker size indicates risk level.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <p className="text-slate-400 text-sm mb-2">Total Hotspots</p>
          <p className="text-3xl font-bold text-white">{mockHotspots.length}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <p className="text-slate-400 text-sm mb-2">States Affected</p>
          <p className="text-3xl font-bold text-white">
            {new Set(mockHotspots.map(h => h.state)).size}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <p className="text-slate-400 text-sm mb-2">Avg Risk Score</p>
          <p className="text-3xl font-bold text-white">
            {(mockHotspots.reduce((sum, h) => sum + h.riskScore, 0) / mockHotspots.length).toFixed(1)}
          </p>
        </div>
      </div>
    </div>
  );
};
