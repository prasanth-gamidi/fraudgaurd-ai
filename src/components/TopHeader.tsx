import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, HelpCircle, Shield, Check, ExternalLink, User, Settings, LogOut, X } from 'lucide-react';
import { NavTab, AlertItem } from '../types';

interface TopHeaderProps {
  onTabChange: (tab: NavTab) => void;
  onLogout: () => void;
  alerts: AlertItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  placeholder?: string;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onTabChange,
  onLogout,
  alerts,
  searchQuery,
  onSearchChange,
  placeholder = "Search transactions, customers, rules..."
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={placeholder}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200/80 rounded-lg text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 focus:border-blue-600 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-3">
          {/* Help Button */}
          <button
            onClick={() => setShowHelpModal(true)}
            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            title="System Documentation & Shortcuts"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Notifications Flyout */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors relative"
              title="Recent Alerts & Triggers"
            >
              <Bell className="w-4 h-4" />
              {alerts.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-84 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Recent Risk Alerts
                  </span>
                  <button
                    onClick={() => {
                      setShowNotifications(false);
                      onTabChange('alerts');
                    }}
                    className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
                  >
                    View all <ExternalLink className="w-3 h-3" />
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                  {alerts.slice(0, 3).map((a) => (
                    <div
                      key={a.id}
                      onClick={() => {
                        setShowNotifications(false);
                        onTabChange('alerts');
                      }}
                      className="p-3.5 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          a.severity === 'CRITICAL' ? 'bg-rose-100 text-rose-700' :
                          a.severity === 'HIGH' ? 'bg-amber-100 text-amber-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {a.severity}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono-num">{a.timeLabel}</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 leading-tight">{a.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{a.customerName} • Risk Score {a.riskScore}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-slate-200" />

          {/* Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&h=80&q=80"
                alt="Alice Smith"
                className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
                referrerPolicy="no-referrer"
              />
              <span className="text-xs font-semibold text-slate-800">Admin Profile</span>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-3.5 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900">Alice Smith</p>
                  <p className="text-[11px] text-slate-500">alice.smith@fraudguard.internal</p>
                  <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold">
                    <Shield className="w-3 h-3" /> Tier 3 Investigator
                  </div>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onTabChange('settings');
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-400" />
                    System Settings
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5 text-rose-500" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">FraudGuard System Guide</h3>
                  <p className="text-xs text-slate-500">Autonomous Neural Risk Engine v4.2</p>
                </div>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3.5 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="font-bold text-slate-800 block mb-1">Risk Scoring Thresholds</span>
                <ul className="space-y-1 text-slate-600">
                  <li><strong className="text-emerald-700">0 - 30 (Low Risk):</strong> Auto-cleared payment channels.</li>
                  <li><strong className="text-blue-700">31 - 70 (Medium Risk):</strong> Monitored & 2FA challenge triggered.</li>
                  <li><strong className="text-rose-700">71 - 100 (High / Critical):</strong> Suspended & queued for manual review.</li>
                </ul>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="font-bold text-slate-800 block mb-1">Hotkeys & Quick Navigation</span>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div><kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">G + D</kbd> Dashboard</div>
                  <div><kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">G + T</kbd> Transactions</div>
                  <div><kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">G + A</kbd> Alerts</div>
                  <div><kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">G + P</kbd> AI Models</div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
