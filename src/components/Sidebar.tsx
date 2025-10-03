import { useState } from 'react';
import { LayoutDashboard, AlertTriangle, MapPin, FileText, Settings } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
}

type NavItem = 'dashboard' | 'alerts' | 'heatmap' | 'reports' | 'settings';

export const Sidebar = ({ isOpen }: SidebarProps) => {
  const [activeItem, setActiveItem] = useState<NavItem>('dashboard');

  const navItems = [
    { id: 'dashboard' as NavItem, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'alerts' as NavItem, label: 'Alerts', icon: AlertTriangle },
    { id: 'heatmap' as NavItem, label: 'Heatmap', icon: MapPin },
    { id: 'reports' as NavItem, label: 'Reports', icon: FileText },
    { id: 'settings' as NavItem, label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <aside
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] bg-slate-900 border-r border-slate-800 transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 w-64`}
      >
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden top-16"
          onClick={() => {}}
        />
      )}
    </>
  );
};
