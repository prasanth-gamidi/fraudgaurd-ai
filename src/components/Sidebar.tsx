import React from 'react';
import { 
  Shield, 
  Lock, 
  LayoutGrid, 
  CreditCard, 
  Users, 
  BarChart3, 
  Cpu, 
  Bell, 
  FileText, 
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onLogout: () => void;
  alertCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  onTabChange, 
  onLogout,
  alertCount = 4
}) => {
  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutGrid },
    { id: 'transactions' as NavTab, label: 'Transactions', icon: CreditCard },
    { id: 'customers' as NavTab, label: 'Customers', icon: Users },
    { id: 'analytics' as NavTab, label: 'Analytics', icon: BarChart3 },
    { id: 'ai-performance' as NavTab, label: 'AI Performance', icon: Cpu },
    { id: 'alerts' as NavTab, label: 'Alerts', icon: Bell, badge: alertCount },
    { id: 'reports' as NavTab, label: 'Reports', icon: FileText },
    { id: 'settings' as NavTab, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#0a1024] text-slate-300 flex flex-col justify-between shrink-0 h-screen sticky top-0 select-none border-r border-slate-800/80 z-30">
      {/* Brand Header */}
      <div>
        <div className="p-5 pb-6 flex items-center gap-3 border-b border-slate-800/60">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30 relative shrink-0">
            <Shield className="w-5 h-5 stroke-[2.4]" />
            <Lock className="w-2.5 h-2.5 text-blue-100 absolute fill-current" />
          </div>
          <div className="overflow-hidden">
            <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
              FraudGuard AI
            </h1>
            <p className="text-[11px] font-medium text-slate-400 truncate">
              Risk Management Unit
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            // Support highlighting transaction-detail under transactions
            const isActive = activeTab === item.id || (item.id === 'transactions' && activeTab === 'transaction-detail');

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full relative flex items-center gap-3 px-5 py-3 text-sm font-medium transition-all text-left ${
                  isActive 
                    ? 'text-white bg-blue-600/10 font-semibold' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {/* Active right bar indicator matching screenshots */}
                {isActive && (
                  <span className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
                )}

                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>

                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-auto bg-rose-500/90 text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Profile at Bottom */}
      <div className="p-4 border-t border-slate-800/60 bg-[#070b1a]">
        <div className="flex items-center justify-between gap-3 group">
          <div 
            onClick={() => onTabChange('settings')}
            className="flex items-center gap-3 cursor-pointer overflow-hidden flex-1 hover:opacity-90 transition-opacity"
            title="Open Settings & Profile"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80"
                alt="Alice Smith"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/40"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0a1024] rounded-full" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">Alice Smith</p>
              <p className="text-[11px] text-slate-400 truncate">Senior Risk Analyst</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            title="Log out of session"
            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
