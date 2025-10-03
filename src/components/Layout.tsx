import { ReactNode, useState } from 'react';
import { Menu, X, Bell, LogOut, Shield, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [unreadCount] = useState(3);

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-800 rounded-lg transition lg:hidden"
            >
              {isSidebarOpen ? (
                <X className="w-5 h-5 text-slate-300" />
              ) : (
                <Menu className="w-5 h-5 text-slate-300" />
              )}
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-white font-semibold text-lg">Cyber-Fraud Dashboard</h1>
                <p className="text-slate-400 text-xs">Real-time Hotspot Prediction</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative p-2 hover:bg-slate-800 rounded-lg transition">
              <Bell className="w-5 h-5 text-slate-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="hidden md:flex items-center gap-3 ml-4 pl-4 border-l border-slate-700">
              <div className="text-right">
                <p className="text-sm text-white font-medium">{user?.fullName}</p>
                <p className="text-xs text-slate-400">
                  {user?.role} - {user?.organization}
                </p>
              </div>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-slate-300" />
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 hover:bg-slate-800 rounded-lg transition text-slate-300 hover:text-red-400"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar isOpen={isSidebarOpen} />

        <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : ''}`}>
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
