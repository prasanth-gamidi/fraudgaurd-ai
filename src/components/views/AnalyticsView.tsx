import React, { useState } from 'react';
import { 
  ArrowDownRight, 
  ArrowUpRight, 
  ShieldCheck, 
  Target, 
  Download, 
  TrendingDown, 
  CreditCard,
  UserX,
  RefreshCw,
  Fingerprint
} from 'lucide-react';
import { NavTab } from '../../types';

interface AnalyticsViewProps {
  onTabChange: (tab: NavTab) => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ onTabChange }) => {
  const [timeRange, setTimeRange] = useState<'Daily' | 'Weekly' | 'Monthly'>('Weekly');

  const handleExportData = () => {
    const data = [
      { day: 'Mon', attempts: 120, blocked: 114, volume: 142000 },
      { day: 'Tue', attempts: 145, blocked: 141, volume: 189000 },
      { day: 'Wed', attempts: 98, blocked: 97, volume: 112000 },
      { day: 'Thu', attempts: 168, blocked: 165, volume: 240000 },
      { day: 'Fri', attempts: 190, blocked: 188, volume: 310000 },
      { day: 'Sat', attempts: 130, blocked: 128, volume: 175000 },
      { day: 'Sun', attempts: 85, blocked: 84, volume: 95000 },
    ];
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["Day,FraudAttempts,AutoBlocked,VolumePrevented"]
      .concat(data.map(d => `${d.day},${d.attempts},${d.blocked},${d.volume}`))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `fraud_trends_${timeRange.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header & Time Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Fraud Analytics</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Deep dive into recent fraud patterns and prevention metrics.
          </p>
        </div>

        {/* Time Toggle Pills */}
        <div className="flex items-center p-1 bg-slate-200/80 rounded-xl">
          {(['Daily', 'Weekly', 'Monthly'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeRange(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                timeRange === t 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Main KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* AVG FRAUD AMOUNT */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Avg Fraud Amount
            </span>
            <p className="text-3xl font-extrabold text-slate-900 font-mono-num mt-2">
              $1,245.00
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold mt-4 pt-3 border-t border-slate-100">
            <ArrowDownRight className="w-4 h-4" />
            <span>-12.5% vs last {timeRange.toLowerCase().replace('ly', '')}</span>
          </div>
        </div>

        {/* RECOVERY RATE */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Recovery Rate
            </span>
            <p className="text-3xl font-extrabold text-slate-900 font-mono-num mt-2">
              68.4%
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-4 pt-3 border-t border-slate-100">
            <ArrowUpRight className="w-4 h-4" />
            <span>+4.2% vs last {timeRange.toLowerCase().replace('ly', '')}</span>
          </div>
        </div>

        {/* DETECTION ACCURACY */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Detection Accuracy
            </span>
            <p className="text-3xl font-extrabold text-slate-900 font-mono-num mt-2">
              99.1%
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mt-4 pt-3 border-t border-slate-100">
            <span>— Stable vs last {timeRange.toLowerCase().replace('ly', '')}</span>
          </div>
        </div>
      </div>

      {/* Main Charts Row: Fraud Trends Over Time (Left) & By Transaction Type (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Fraud Trends Over Time (8 Cols) */}
        <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Fraud Trends Over Time</h2>
              <p className="text-xs text-slate-500">Volume of prevented attacks across current billing cycle</p>
            </div>
            <button
              onClick={handleExportData}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Data</span>
            </button>
          </div>

          {/* SVG Smooth Area Chart */}
          <div className="h-64 w-full relative pt-2">
            <svg viewBox="0 0 600 200" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.30" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="40" x2="600" y2="40" stroke="#f1f5f9" strokeDasharray="4 4" />
              <line x1="0" y1="90" x2="600" y2="90" stroke="#f1f5f9" strokeDasharray="4 4" />
              <line x1="0" y1="140" x2="600" y2="140" stroke="#f1f5f9" strokeDasharray="4 4" />
              <line x1="0" y1="180" x2="600" y2="180" stroke="#e2e8f0" />

              {/* Shaded Area */}
              <path
                d="M 0,160 C 90,130 180,60 270,110 C 360,160 450,40 540,70 L 600,50 L 600,180 L 0,180 Z"
                fill="url(#trendGrad)"
              />

              {/* Line */}
              <path
                d="M 0,160 C 90,130 180,60 270,110 C 360,160 450,40 540,70 L 600,50"
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Highlight Points */}
              {[[0, 160], [90, 130], [180, 60], [270, 110], [360, 160], [450, 40], [540, 70], [600, 50]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4.5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
              ))}
            </svg>

            {/* X-Axis labels */}
            <div className="flex justify-between text-[11px] font-semibold text-slate-400 mt-2 px-1">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>

        {/* By Transaction Type Breakdown (4 Cols) */}
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-slate-900">By Transaction Type</h2>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">
                Attribution
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-5">Primary attack vectors identified by classifier</p>

            <div className="space-y-4">
              {/* Card Not Present */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                    Card Not Present (CNP)
                  </span>
                  <span className="font-mono-num text-slate-900">45%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '45%' }} />
                </div>
              </div>

              {/* Account Takeover */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <UserX className="w-3.5 h-3.5 text-indigo-600" />
                    Account Takeover (ATO)
                  </span>
                  <span className="font-mono-num text-slate-900">30%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: '30%' }} />
                </div>
              </div>

              {/* Friendly Fraud */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                    Friendly Fraud
                  </span>
                  <span className="font-mono-num text-slate-900">15%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '15%' }} />
                </div>
              </div>

              {/* Synthetic Identity */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <Fingerprint className="w-3.5 h-3.5 text-rose-500" />
                    Synthetic Identity
                  </span>
                  <span className="font-mono-num text-slate-900">10%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Heuristic Engine: <strong>Active</strong></span>
            <button
              onClick={() => onTabChange('ai-performance')}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Examine SHAP &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
