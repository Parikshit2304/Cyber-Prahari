import { useState, useEffect } from 'react';
import { Bell, AlertTriangle, CheckCircle, Clock, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockAlerts } from '../utils/mockData';
import type { Alert, Severity } from '../types';

export const Alerts = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'high'>('all');

  useEffect(() => {
    const userAlerts = mockAlerts.filter(alert =>
      alert.targetRoles.includes(user?.role || 'LEA')
    );
    setAlerts(userAlerts);
  }, [user]);

  const markAsRead = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, isRead: true } : alert
      )
    );
  };

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(alert => ({ ...alert, isRead: true })));
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'unread') return !alert.isRead;
    if (filter === 'high') return alert.severity === 'High';
    return true;
  });

  const unreadCount = alerts.filter(a => !a.isRead).length;

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'High':
        return 'text-red-400 bg-red-900/20 border-red-800';
      case 'Medium':
        return 'text-yellow-400 bg-yellow-900/20 border-yellow-800';
      case 'Low':
        return 'text-green-400 bg-green-900/20 border-green-800';
    }
  };

  const getAlertIcon = (severity: Severity) => {
    switch (severity) {
      case 'High':
        return <AlertTriangle className="w-5 h-5 text-red-400" />;
      case 'Medium':
        return <Bell className="w-5 h-5 text-yellow-400" />;
      case 'Low':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Alerts & Notifications
          </h2>
          <p className="text-slate-400">
            Stay updated with real-time fraud alerts and system notifications
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
          >
            Mark All as Read
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <Bell className="w-8 h-8 text-blue-500 mb-3" />
          <p className="text-slate-400 text-sm mb-1">Total Alerts</p>
          <p className="text-3xl font-bold text-white">{alerts.length}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <AlertTriangle className="w-8 h-8 text-red-500 mb-3" />
          <p className="text-slate-400 text-sm mb-1">Unread</p>
          <p className="text-3xl font-bold text-white">{unreadCount}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <CheckCircle className="w-8 h-8 text-green-500 mb-3" />
          <p className="text-slate-400 text-sm mb-1">High Priority</p>
          <p className="text-3xl font-bold text-white">
            {alerts.filter(a => a.severity === 'High').length}
          </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-slate-400" />
            <span className="text-white font-medium">Filter Alerts</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === 'unread'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Unread
            </button>
            <button
              onClick={() => setFilter('high')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === 'high'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              High Priority
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredAlerts.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">No alerts to display</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border transition ${
                  alert.isRead
                    ? 'bg-slate-800/30 border-slate-800'
                    : 'bg-slate-800 border-slate-700'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1">{getAlertIcon(alert.severity)}</div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h4 className={`font-semibold ${alert.isRead ? 'text-slate-300' : 'text-white'}`}>
                        {alert.title}
                      </h4>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(
                            alert.severity
                          )}`}
                        >
                          {alert.severity}
                        </span>
                        {!alert.isRead && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 mb-3">{alert.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        {formatTime(alert.createdAt)}
                      </div>

                      {!alert.isRead && (
                        <button
                          onClick={() => markAsRead(alert.id)}
                          className="text-xs text-blue-400 hover:text-blue-300 font-medium"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
