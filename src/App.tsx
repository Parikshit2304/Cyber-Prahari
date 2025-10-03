import { useAuth, AuthProvider } from './context/AuthContext';
import { Login } from './components/Login';
import { Layout } from './components/Layout';
import { LEADashboard } from './components/dashboards/LEADashboard';
import { FIDashboard } from './components/dashboards/FIDashboard';
import { I4CDashboard } from './components/dashboards/I4CDashboard';
import { Heatmap } from './components/Heatmap';
import { Alerts } from './components/Alerts';
import { Reports } from './components/Reports';
import { useState } from 'react';

type View = 'dashboard' | 'alerts' | 'heatmap' | 'reports';

function AppContent() {
  const { user, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<View>('dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'LEA':
        return <LEADashboard />;
      case 'FI':
        return <FIDashboard />;
      case 'I4C':
        return <I4CDashboard />;
      default:
        return <LEADashboard />;
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return renderDashboard();
      case 'alerts':
        return <Alerts />;
      case 'heatmap':
        return <Heatmap />;
      case 'reports':
        return <Reports />;
      default:
        return renderDashboard();
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              currentView === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setCurrentView('alerts')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              currentView === 'alerts'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Alerts
          </button>
          <button
            onClick={() => setCurrentView('heatmap')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              currentView === 'heatmap'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Heatmap
          </button>
          <button
            onClick={() => setCurrentView('reports')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              currentView === 'reports'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Reports
          </button>
        </div>

        {renderView()}
      </div>
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
