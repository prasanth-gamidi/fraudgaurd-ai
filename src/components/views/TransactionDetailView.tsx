import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Printer, 
  Download, 
  CheckCircle, 
  ShieldAlert, 
  AlertTriangle, 
  MapPin, 
  Smartphone, 
  Globe, 
  User, 
  Clock, 
  CreditCard,
  Building,
  Check,
  Zap
} from 'lucide-react';
import { Transaction, NavTab } from '../../types';

interface TransactionDetailViewProps {
  transaction: Transaction;
  onBack: () => void;
  onUpdateStatus: (txnId: string, newStatus: 'GENUINE' | 'FRAUD') => void;
  onTabChange: (tab: NavTab) => void;
}

export const TransactionDetailView: React.FC<TransactionDetailViewProps> = ({
  transaction,
  onBack,
  onUpdateStatus,
}) => {
  const [currentStatus, setCurrentStatus] = useState(transaction.status);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const handleAction = (status: 'GENUINE' | 'FRAUD') => {
    setCurrentStatus(status);
    onUpdateStatus(transaction.id, status);
    setFeedbackToast(
      status === 'GENUINE'
        ? `Transaction ${transaction.id} marked as GENUINE. Risk flag cleared.`
        : `Transaction ${transaction.id} confirmed as FRAUD. Account temporarily frozen.`
    );
    setTimeout(() => setFeedbackToast(null), 3500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(transaction, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `transaction_${transaction.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // SVG Radial Ring calculation
  const score = transaction.riskScore;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Toast Feedback */}
      {feedbackToast && (
        <div className="p-3 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xl flex items-center justify-between animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{feedbackToast}</span>
          </div>
          <button onClick={() => setFeedbackToast(null)} className="text-slate-400 hover:text-white text-xs">
            ✕
          </button>
        </div>
      )}

      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Transactions</span>
        </button>

        <span className="text-xs font-mono font-bold text-slate-400">
          ID: {transaction.id}
        </span>
      </div>

      {/* Header with Title and Decisions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Review Transaction {transaction.id}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Analyze risk factors and determine the final status for {transaction.id}.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handlePrint}
            className="px-3 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span>Print</span>
          </button>

          <button
            onClick={handleExportJSON}
            className="px-3 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export</span>
          </button>

          <button
            onClick={() => handleAction('GENUINE')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer ${
              currentStatus === 'GENUINE'
                ? 'bg-emerald-600 text-white ring-2 ring-emerald-600/30'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
            }`}
          >
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Mark as Genuine</span>
          </button>

          <button
            onClick={() => handleAction('FRAUD')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer ${
              currentStatus === 'FRAUD' || currentStatus === 'BLOCKED'
                ? 'bg-rose-600 text-white ring-2 ring-rose-600/30'
                : 'bg-[#0f172a] hover:bg-slate-800 text-white'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <span>Mark as Fraud</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* TRANSACTION SUMMARY CARD */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Transaction Summary
              </span>
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                currentStatus === 'GENUINE'
                  ? 'bg-emerald-100 text-emerald-800'
                  : currentStatus === 'FRAUD' || currentStatus === 'BLOCKED'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {currentStatus === 'UNDER_REVIEW' ? 'Review Required' : currentStatus.replace('_', ' ')}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div>
                <p className="text-[11px] font-medium text-slate-400">Amount</p>
                <p className="text-lg font-bold text-slate-900 font-mono-num mt-0.5">
                  ${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium text-slate-400">Date & Time</p>
                <p className="text-xs font-semibold text-slate-800 font-mono mt-1">
                  {transaction.dateTime}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium text-slate-400">Merchant</p>
                <p className="text-xs font-semibold text-slate-800 mt-1">
                  {transaction.merchant || 'Global Merchant Gateway'}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium text-slate-400">Type</p>
                <p className="text-xs font-semibold text-slate-800 mt-1">
                  {transaction.type || `${transaction.method} Transfer`}
                </p>
              </div>
            </div>
          </div>

          {/* 2-Column Subgrid: Customer Profile & Device Network */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Customer Profile */}
            <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Customer Profile
              </span>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                  {transaction.customerName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{transaction.customerName}</p>
                  <p className="text-[11px] text-slate-400 font-mono">ID: {transaction.customerId}</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 pt-1 border-t border-slate-100">
                <div className="flex justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="font-medium text-slate-800">e.jensen@example.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="font-medium text-slate-800">+1 (555) 019-2834</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Account Age:</span>
                  <span className="font-medium text-slate-800">4 Years, 2 Months</span>
                </div>
              </div>
            </div>

            {/* Device & Network */}
            <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Device & Network
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-rose-100 text-rose-700 rounded-full">
                  VPN Detected
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">IP Address:</span>
                  <span className="font-mono font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
                    {transaction.ipAddress || '192.168.1.144'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Location:</span>
                  <span className="font-semibold text-rose-600 flex items-center gap-1">
                    <Globe className="w-3 h-3 text-rose-500" />
                    {transaction.location}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Device:</span>
                  <span className="font-medium text-slate-800">{transaction.device || 'MacBook Pro (macOS 13.2)'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Browser:</span>
                  <span className="font-medium text-slate-800">{transaction.browser || 'Chrome 114.0.0'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Customer Activity Timeline */}
          <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-3">
              Recent Customer Activity
            </span>

            <div className="space-y-3">
              {(transaction.recentActivity || [
                { merchant: 'Tech Haven Electronics', type: 'Online Purchase', amount: 4250.00, timestamp: 'Oct 24, 14:32', active: true },
                { merchant: 'Tech Haven Electronics', type: 'Failed Attempt (CVV)', amount: 4250.00, timestamp: 'Oct 24, 14:28', failed: true, reason: 'CVV Mismatch' },
                { merchant: 'Digital River Media', type: 'Online Subscription', amount: 49.99, timestamp: 'Oct 22, 09:15' }
              ]).map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border flex items-center justify-between text-xs transition-all ${
                    item.active 
                      ? 'bg-blue-50/60 border-blue-200' 
                      : item.failed
                      ? 'bg-rose-50/40 border-rose-200'
                      : 'bg-slate-50 border-slate-200/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-2 h-2 rounded-full ${
                      item.active ? 'bg-blue-600' : item.failed ? 'bg-rose-500' : 'bg-slate-400'
                    }`} />
                    <div>
                      <p className="font-bold text-slate-900 flex items-center gap-1.5">
                        {item.merchant}
                        {item.failed && (
                          <span className="text-[10px] font-bold text-rose-600 bg-rose-100 px-1.5 rounded">
                            {item.reason || 'Failed'}
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.type} • {item.timestamp}</p>
                    </div>
                  </div>

                  <span className="font-mono font-bold text-slate-900">
                    ${item.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Risk Assessment Dark Card (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="bg-[#0b1329] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-500/20 text-blue-400 rounded-lg">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  AI Risk Assessment
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">XGBoost v4.2</span>
            </div>

            {/* Radial Ring Gauge */}
            <div className="flex flex-col items-center justify-center py-2">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="10"
                    fill="transparent"
                    className="text-slate-800"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r={radius}
                    stroke="url(#riskGradient)"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                  <defs>
                    <linearGradient id="riskGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#ef4444" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-extrabold font-mono-num text-white tracking-tight">
                    {score}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                    / 100 Risk
                  </span>
                </div>
              </div>

              <div className="mt-3 text-center">
                <h3 className="text-base font-bold text-rose-400">Likely Fraud</h3>
                <p className="text-xs text-slate-400 mt-0.5">Confidence interval: High (94%)</p>
              </div>
            </div>

            {/* Key Contributing Factors */}
            <div className="space-y-3 pt-2 border-t border-slate-800/80">
              <span className="text-xs font-bold text-slate-300 block">
                Key Contributing Factors
              </span>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-rose-400 font-semibold mb-1">
                    <span>• Unusual IP Location</span>
                    <span className="font-mono text-[11px]">+42 pts</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    IP address located in Kyiv, Ukraine mismatches registered US residential billing by &gt;5,000 miles.
                  </p>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-amber-400 font-semibold mb-1">
                    <span>• High-Velocity Sequence</span>
                    <span className="font-mono text-[11px]">+28 pts</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    3rd transaction attempt within a 10-minute window following a failed CVV retry.
                  </p>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-blue-400 font-semibold mb-1">
                    <span>• New Device Fingerprint</span>
                    <span className="font-mono text-[11px]">+19 pts</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    First-seen browser canvas & hardware token never previously associated with user account.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
