import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  Plus, 
  X, 
  Check, 
  ShieldCheck, 
  TrendingUp, 
  Filter,
  Sparkles
} from 'lucide-react';
import { ANOMALOUS_CLUSTERS } from '../../data/mockData';
import { NavTab } from '../../types';

interface ReportsViewProps {
  onTabChange: (tab: NavTab) => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ onTabChange }) => {
  const [reportType, setReportType] = useState<'Risk Analysis Detail' | 'Executive Summary' | 'Transaction Anomalies'>('Risk Analysis Detail');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [filters, setFilters] = useState<string[]>(['High Risk', 'Region: NA']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastGeneratedTime, setLastGeneratedTime] = useState('October 24, 2023 15:45 UTC');

  const removeFilter = (tag: string) => {
    setFilters(filters.filter(f => f !== tag));
  };

  const addFilter = () => {
    const options = ['Method: Wire', 'Amount > $10k', 'Score > 80', 'VPN: True'];
    const next = options.find(o => !filters.includes(o));
    if (next) setFilters([...filters, next]);
  };

  const handleGeneratePreview = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setLastGeneratedTime(new Date().toLocaleString());
    }, 450);
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["ClusterID,Vector,Confidence,Status"]
      .concat(ANOMALOUS_CLUSTERS.map(c => `${c.id},"${c.vector}",${c.confidence}%,${c.status}`))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `report_${reportType.toLowerCase().replace(/ /g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Report Generator</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure and generate custom risk analysis reports.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs shadow-blue-600/20 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Split: Configuration (Left) & Live Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Configuration Form (4 Cols) */}
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Configuration
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Parameters & Filter Definitions</p>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Date Range
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:bg-white focus:outline-none"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days (Quarterly)</option>
              <option>Year to Date (YTD)</option>
            </select>
          </div>

          {/* Report Type Radios */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Report Type
            </label>
            <div className="space-y-2">
              {(['Risk Analysis Detail', 'Executive Summary', 'Transaction Anomalies'] as const).map((type) => (
                <label
                  key={type}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                    reportType === type
                      ? 'bg-blue-50/60 border-blue-300 text-blue-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="reportType"
                    checked={reportType === type}
                    onChange={() => setReportType(type)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Filters Applied */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Filters Applied
            </label>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <span
                  key={f}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                >
                  {f}
                  <button onClick={() => removeFilter(f)} className="hover:text-rose-500">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}

              <button
                onClick={addFilter}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-dashed border-slate-300 text-blue-600 hover:bg-blue-50 text-xs font-semibold transition-colors"
              >
                <Plus className="w-3 h-3" /> Add Filter
              </button>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGeneratePreview}
            disabled={isGenerating}
            className="w-full py-2.5 bg-[#0a1024] hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Generate Preview</span>
              </>
            )}
          </button>
        </div>

        {/* Right: Live Preview Document (8 Cols) */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
          {/* Header of the report document */}
          <div className="flex items-start justify-between border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-base font-bold text-slate-900">{reportType}</h2>
                <span className="text-[10px] font-mono text-slate-400">(REF: RPT-894-AXL)</span>
              </div>
              <p className="text-xs text-slate-500">
                FraudGuard AI Risk Engine • Generated: {lastGeneratedTime}
              </p>
            </div>

            <span className="text-[10px] font-bold px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              LIVE PREVIEW
            </span>
          </div>

          {/* 4 Summary Stat Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[11px] text-slate-400 block font-medium">Total Monitored</span>
              <span className="text-xl font-bold text-slate-900 font-mono-num mt-0.5 block">14.2M</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[11px] text-slate-400 block font-medium">Flagged Rate</span>
              <span className="text-xl font-bold text-amber-600 font-mono-num mt-0.5 block">2.4%</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[11px] text-slate-400 block font-medium">False Positives</span>
              <span className="text-xl font-bold text-emerald-600 font-mono-num mt-0.5 block">0.8%</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[11px] text-slate-400 block font-medium">Risk Exposure</span>
              <span className="text-xl font-bold text-rose-600 font-mono-num mt-0.5 block">$4.1M</span>
            </div>
          </div>

          {/* Volume vs Risk Threshold curve */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>Volume vs Risk Threshold (Last 30 Days)</span>
              <span className="text-[10px] font-semibold text-slate-400">Rendered Data</span>
            </div>

            <div className="h-44 w-full bg-slate-50/70 p-3 rounded-xl border border-slate-200/60">
              <svg viewBox="0 0 500 130" className="w-full h-full overflow-visible">
                <line x1="0" y1="30" x2="500" y2="30" stroke="#e2e8f0" strokeDasharray="3 3" />
                <line x1="0" y1="70" x2="500" y2="70" stroke="#e2e8f0" strokeDasharray="3 3" />
                <line x1="0" y1="110" x2="500" y2="110" stroke="#cbd5e1" />

                {/* Risk Curve */}
                <path
                  d="M 0,90 C 70,70 140,110 210,50 C 280,30 350,80 420,40 L 500,60"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                />

                {/* Shaded Area under curve */}
                <path
                  d="M 0,90 C 70,70 140,110 210,50 C 280,30 350,80 420,40 L 500,60 L 500,110 L 0,110 Z"
                  fill="#3b82f6"
                  fillOpacity="0.1"
                />
              </svg>
            </div>
          </div>

          {/* Top Anomalous Clusters Table */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-800">Top Anomalous Clusters</h3>
            <div className="rounded-xl border border-slate-200/80 overflow-hidden">
              <table className="w-full text-left text-xs font-medium">
                <thead className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Cluster ID</th>
                    <th className="py-2.5 px-3">Attack Vector</th>
                    <th className="py-2.5 px-3">Confidence</th>
                    <th className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-xs">
                  {ANOMALOUS_CLUSTERS.map((cl) => (
                    <tr key={cl.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-bold text-blue-600">{cl.id}</td>
                      <td className="py-2.5 px-3 font-sans text-slate-900">{cl.vector}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-700">{cl.confidence}%</td>
                      <td className="py-2.5 px-3 text-right">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-sans ${
                          cl.status === 'CRITICAL' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {cl.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
