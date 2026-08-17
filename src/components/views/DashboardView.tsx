import React from 'react';
import { 
  FileText, 
  Cpu, 
  CreditCard, 
  AlertTriangle, 
  ShieldAlert, 
  DollarSign, 
  Users, 
  ArrowRight,
  MoreVertical,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { Transaction, NavTab } from '../../types';

interface DashboardViewProps {
  transactions: Transaction[];
  onTabChange: (tab: NavTab) => void;
  onSelectTransaction: (txn: Transaction) => void;
  onRunScan: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  transactions,
  onTabChange,
  onSelectTransaction,
  onRunScan,
}) => {
  const suspiciousList = transactions.filter(t => t.riskScore >= 70 || t.status === 'UNDER_REVIEW' || t.status === 'BLOCKED');

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Overview</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time risk monitoring and transaction analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onTabChange('reports')}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-slate-500" />
            <span>Generate Daily Report</span>
          </button>

          <button
            onClick={onRunScan}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center gap-2 shadow-xs shadow-blue-600/20 transition-colors cursor-pointer"
          >
            <Cpu className="w-4 h-4" />
            <span>Run ML Scan</span>
          </button>
        </div>
      </div>

      {/* 5 KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* Total Transactions */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Transactions</span>
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 font-mono-num">1.2M</p>
          <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold mt-1">
            <TrendingUp className="w-3 h-3" />
            <span>+8.4% this week</span>
          </div>
        </div>

        {/* Suspicious */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Suspicious</span>
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-amber-600 mt-2 font-mono-num">4,502</p>
          <p className="text-[11px] text-slate-500 mt-1">0.37% of volume</p>
        </div>

        {/* Confirmed Fraud */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Confirmed Fraud</span>
            <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-rose-600 mt-2 font-mono-num">890</p>
          <p className="text-[11px] text-slate-500 mt-1">Auto-intercepted</p>
        </div>

        {/* Fraud Amount */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Fraud Amount</span>
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 font-mono-num">$42.5M</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">94% prevented</p>
        </div>

        {/* High-Risk Customers */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">High-Risk Customers</span>
            <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 font-mono-num">124</p>
          <button 
            onClick={() => onTabChange('customers')}
            className="text-[11px] text-blue-600 hover:text-blue-700 font-semibold mt-1 flex items-center gap-0.5"
          >
            Review accounts →
          </button>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Transaction Volume Wave Chart (2 Cols) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Transaction Volume</h2>
              <p className="text-xs text-slate-500">Live 7-day throughput vs anomaly thresholds</p>
            </div>
            <button className="text-slate-400 hover:text-slate-600 p-1">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>

          {/* SVG Smooth Area Chart */}
          <div className="h-56 w-full relative pt-2">
            <svg viewBox="0 0 600 180" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="fraudGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.20" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="30" x2="600" y2="30" stroke="#f1f5f9" strokeDasharray="3 3" />
              <line x1="0" y1="75" x2="600" y2="75" stroke="#f1f5f9" strokeDasharray="3 3" />
              <line x1="0" y1="120" x2="600" y2="120" stroke="#f1f5f9" strokeDasharray="3 3" />
              <line x1="0" y1="160" x2="600" y2="160" stroke="#e2e8f0" />

              {/* Volume Area */}
              <path
                d="M 0,140 C 60,110 120,60 180,90 C 240,120 300,40 360,50 C 420,60 480,120 540,80 L 600,60 L 600,160 L 0,160 Z"
                fill="url(#volGrad)"
              />
              <path
                d="M 0,140 C 60,110 120,60 180,90 C 240,120 300,40 360,50 C 420,60 480,120 540,80 L 600,60"
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.5"
              />

              {/* Data points */}
              {[[0, 140], [100, 80], [200, 100], [300, 45], [400, 55], [500, 95], [600, 60]].map(([x, y], idx) => (
                <circle key={idx} cx={x} cy={y} r="4" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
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

        {/* Classification Breakdown Graphic (1 Col) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-slate-900">Classification</h2>
              <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                Live Model
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Volume breakdown across confidence strata</p>

            {/* Visual Geometric Funnel / Segment Graphic */}
            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    Genuine (Auto-Approved)
                  </span>
                  <span className="font-mono-num text-slate-900">92.4%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '92.4%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    Suspicious (Under Review)
                  </span>
                  <span className="font-mono-num text-slate-900">5.2%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '5.2%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    Confirmed Fraud (Blocked)
                  </span>
                  <span className="font-mono-num text-slate-900">2.4%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '2.4%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">ML Confidence: <strong>98.2%</strong></span>
            <button
              onClick={() => onTabChange('ai-performance')}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Model Metrics →
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Suspicious Activity & Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Suspicious Activity Table (2 Cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Recent Suspicious Activity</h2>
              <p className="text-xs text-slate-500">Transactions requiring immediate investigator attention</p>
            </div>
            <button
              onClick={() => onTabChange('transactions')}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 font-semibold">Txn ID</th>
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Amount</th>
                  <th className="pb-3 font-semibold">Risk Score</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {suspiciousList.slice(0, 4).map((txn) => (
                  <tr
                    key={txn.id}
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                    onClick={() => {
                      onSelectTransaction(txn);
                      onTabChange('transaction-detail');
                    }}
                  >
                    <td className="py-3 font-mono font-semibold text-blue-600">
                      {txn.id}
                    </td>
                    <td className="py-3 font-medium text-slate-900">
                      {txn.customerName}
                    </td>
                    <td className="py-3 font-mono font-semibold text-slate-900">
                      ${txn.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                        txn.riskScore >= 80 
                          ? 'bg-rose-100 text-rose-700' 
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {txn.riskScore} / 100
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        txn.status === 'BLOCKED'
                          ? 'bg-slate-900 text-white'
                          : txn.status === 'UNDER_REVIEW'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}>
                        {txn.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <span className="text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 inline-flex items-center gap-1 transition-transform">
                        Review →
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risk Distribution Card (1 Col) */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900 mb-1">Risk Distribution</h2>
            <p className="text-xs text-slate-500 mb-5">Portfolio breakdown by risk index</p>

            <div className="space-y-4">
              {/* Low Risk */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Low Risk (0 - 30)</span>
                  <span className="text-slate-900 font-mono-num">85%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-300 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

              {/* Medium Risk */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Medium Risk (31 - 70)</span>
                  <span className="text-slate-900 font-mono-num">12%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '12%' }} />
                </div>
              </div>

              {/* High Risk */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">High Risk (71 - 100)</span>
                  <span className="text-rose-600 font-mono-num">3%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '3%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Total Scanned: <strong>1,245,102</strong></span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
        </div>
      </div>
    </div>
  );
};
