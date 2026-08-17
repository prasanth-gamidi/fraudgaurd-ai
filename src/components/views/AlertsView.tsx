import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  CheckCheck, 
  Search, 
  Plus, 
  Info, 
  Globe, 
  ExternalLink, 
  Check, 
  Clock, 
  Building2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { AlertItem, NavTab } from '../../types';

interface AlertsViewProps {
  alerts: AlertItem[];
  onTabChange: (tab: NavTab) => void;
  onSelectCustomerByName?: (name: string) => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({ 
  alerts: initialAlerts,
  onTabChange,
  onSelectCustomerByName
}) => {
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);
  const [selectedAlertId, setSelectedAlertId] = useState<string>(initialAlerts[0]?.id || 'alert-1');
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM'>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredAlerts = alerts.filter(a => {
    if (selectedFilter === 'ALL') return true;
    return a.severity === selectedFilter;
  });

  const activeAlert = alerts.find(a => a.id === selectedAlertId) || alerts[0];

  const handleDismiss = (id: string) => {
    setToastMessage(`Alert ${activeAlert.alertCode} dismissed.`);
    setAlerts(alerts.map(a => a.id === id ? { ...a, status: 'dismissed' } : a));
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleFlagForReview = (id: string) => {
    setToastMessage(`Alert ${activeAlert.alertCode} assigned to Tier 3 Review Queue.`);
    setAlerts(alerts.map(a => a.id === id ? { ...a, status: 'review' } : a));
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleInvestigate = (customerName: string) => {
    if (onSelectCustomerByName) {
      onSelectCustomerByName(customerName);
    }
    onTabChange('transactions');
  };

  const handleMarkAllRead = () => {
    setToastMessage('All pending alerts marked as acknowledged.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Toast */}
      {toastMessage && (
        <div className="p-3 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xl flex items-center justify-between animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Main Split Layout: Inbox (Left) & Investigation Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Inbox (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Alerts Inbox</h2>
            <button
              onClick={handleMarkAllRead}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
            >
              Mark all read
            </button>
          </div>

          {/* Severity Tabs */}
          <div className="p-2 border-b border-slate-100 flex items-center gap-1 bg-slate-50/70">
            {(['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => setSelectedFilter(sev)}
                className={`flex-1 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                  selectedFilter === sev
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {sev === 'ALL' ? 'All' : sev}
              </button>
            ))}
          </div>

          {/* List of alerts */}
          <div className="divide-y divide-slate-100 max-h-[580px] overflow-y-auto">
            {filteredAlerts.map((alert) => {
              const isSelected = alert.id === selectedAlertId;
              return (
                <div
                  key={alert.id}
                  onClick={() => setSelectedAlertId(alert.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected ? 'bg-blue-50/70 border-l-4 border-blue-600' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      alert.severity === 'CRITICAL'
                        ? 'bg-rose-100 text-rose-700'
                        : alert.severity === 'HIGH'
                        ? 'bg-amber-100 text-amber-700'
                        : alert.severity === 'MEDIUM'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {alert.severity}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono-num">{alert.timeLabel}</span>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 leading-snug">{alert.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">{alert.customerName}</p>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100/60 text-[10px]">
                    <span className="font-mono text-slate-400">ID: {alert.customerId}</span>
                    <span className="font-mono font-bold text-rose-600">Risk: {alert.riskScore}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Investigation (8 Cols) */}
        {activeAlert && (
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-6">
            {/* Header with Severity Badge & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    activeAlert.severity === 'CRITICAL'
                      ? 'bg-rose-100 text-rose-700 border border-rose-200'
                      : 'bg-amber-100 text-amber-700 border border-amber-200'
                  }`}>
                    {activeAlert.severity} ALERT
                  </span>
                  <span className="text-xs font-mono text-slate-400">ID: {activeAlert.alertCode}</span>
                </div>
                <h1 className="text-lg font-bold text-slate-900 tracking-tight">{activeAlert.title}</h1>
                <p className="text-xs text-slate-500">
                  Generated at {activeAlert.fullTimestamp} • Rule Set: <strong className="text-slate-700">{activeAlert.ruleSet}</strong>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDismiss(activeAlert.id)}
                  className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  Dismiss
                </button>
                <button
                  onClick={() => handleFlagForReview(activeAlert.id)}
                  className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  Flag for Review
                </button>
                <button
                  onClick={() => handleInvestigate(activeAlert.customerName)}
                  className="px-3.5 py-1.5 bg-[#0a1024] hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Investigate</span>
                </button>
              </div>
            </div>

            {/* Entity Context & Calculated Risk Score */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Entity Context (2 Cols) */}
              <div className="sm:col-span-2 p-4 bg-slate-50 rounded-xl border border-slate-200/60 space-y-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Entity Context
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                    AF
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">{activeAlert.customerName}</h3>
                    <p className="text-[11px] text-slate-500">{activeAlert.accountType} • Tenure: {activeAlert.tenure}</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Account Balance</span>
                  <span className="font-mono font-bold text-slate-900">{activeAlert.accountBalance}</span>
                </div>
              </div>

              {/* Calculated Risk Score (1 Col) */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60 flex flex-col justify-between items-center text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Calculated Risk Score
                </span>
                <div className="py-1">
                  <span className="text-4xl font-extrabold text-rose-600 font-mono-num">
                    {activeAlert.riskScore}
                  </span>
                  <div className="w-8 h-1 bg-rose-500 rounded-full mx-auto mt-1" />
                </div>
                <span className="text-[11px] text-slate-500">Out of 100 Risk Index</span>
              </div>
            </div>

            {/* Trigger Details & Event Table */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-900 block">Trigger Details</span>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                {activeAlert.triggerDescription}
              </p>

              {/* Event Table */}
              <div className="rounded-xl border border-slate-200/80 overflow-hidden">
                <table className="w-full text-left text-xs font-medium">
                  <thead className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 uppercase">
                    <tr>
                      <th className="py-2.5 px-3">Timestamp</th>
                      <th className="py-2.5 px-3">Event Type</th>
                      <th className="py-2.5 px-3">IP Address</th>
                      <th className="py-2.5 px-3">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeAlert.events.map((evt, idx) => (
                      <tr key={idx} className={evt.highlightRed ? 'bg-rose-50/50' : ''}>
                        <td className="py-2.5 px-3 font-mono text-slate-500">{evt.timestamp}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{evt.eventType}</td>
                        <td className={`py-2.5 px-3 font-mono ${evt.highlightRed ? 'font-bold text-rose-600' : 'text-slate-700'}`}>
                          {evt.ipAddress}
                        </td>
                        <td className={`py-2.5 px-3 ${evt.highlightRed ? 'font-bold text-rose-600' : 'text-slate-700'}`}>
                          {evt.location}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Risk Factors */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-900 block">Risk Factors</span>
              <div className="flex items-center gap-2 flex-wrap">
                {activeAlert.riskFactors.map((rf, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium"
                  >
                    {rf.iconType === 'plus' ? (
                      <span className="text-rose-500 font-bold">+</span>
                    ) : (
                      <Info className="w-3 h-3 text-blue-500" />
                    )}
                    <span>{rf.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
