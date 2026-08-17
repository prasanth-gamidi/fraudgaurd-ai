import React, { useState } from 'react';
import { 
  CheckCircle, 
  Target, 
  Gauge, 
  Activity, 
  Download, 
  History, 
  Cpu, 
  Sparkles,
  TrendingUp,
  Info
} from 'lucide-react';
import { MODEL_METRICS_DATA } from '../../data/mockData';
import { NavTab } from '../../types';

interface AIPerformanceViewProps {
  onTabChange: (tab: NavTab) => void;
}

export const AIPerformanceView: React.FC<AIPerformanceViewProps> = ({ onTabChange }) => {
  const [selectedModel, setSelectedModel] = useState<'LOG REG' | 'RF' | 'XGBOOST'>('XGBOOST');
  const [showVersionModal, setShowVersionModal] = useState(false);

  const modelData = MODEL_METRICS_DATA[selectedModel];

  const handleExportModelReport = () => {
    const reportText = `FraudGuard AI - Model Performance Audit Report\nModel: ${modelData.name}\nAUC: ${modelData.auc}\nAccuracy: ${modelData.accuracy}%\nPrecision: ${modelData.precision}%\nRecall: ${modelData.recall}%\nF1 Score: ${modelData.f1}%\nTimestamp: ${new Date().toISOString()}`;
    const element = document.createElement("a");
    const file = new Blob([reportText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `model_performance_${selectedModel.toLowerCase().replace(' ', '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 bg-grid-pattern p-2 -m-2 rounded-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">AI Model Performance</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Production Model: <strong className="text-slate-800 font-mono">XGBoost-Fraud-v4.2</strong> • Last updated: Today, 08:45 AM UTC
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowVersionModal(true)}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-slate-500" />
            <span>Version History</span>
          </button>

          <button
            onClick={handleExportModelReport}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs shadow-blue-600/20 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* ACCURACY */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Accuracy</span>
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 font-mono-num">
            {modelData.accuracy}%
          </p>
          <p className="text-[11px] text-blue-600 font-semibold mt-1">↗ +0.4% from v4.1</p>
        </div>

        {/* PRECISION */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Precision</span>
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 font-mono-num">
            {modelData.precision}%
          </p>
          <p className="text-[11px] text-blue-600 font-semibold mt-1">↗ +1.2% from v4.1</p>
        </div>

        {/* RECALL */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Recall</span>
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <Gauge className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 font-mono-num">
            {modelData.recall}%
          </p>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">→ No change</p>
        </div>

        {/* F1 SCORE */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">F1 Score</span>
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 font-mono-num">
            {modelData.f1}%
          </p>
          <p className="text-[11px] text-blue-600 font-semibold mt-1">↗ +0.6% from v4.1</p>
        </div>
      </div>

      {/* Mid Row: Model Comparison ROC-AUC & Confusion Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Model Comparison ROC-AUC (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Model Comparison: ROC-AUC</h2>
              <p className="text-xs text-slate-500">True Positive vs False Positive trade-off</p>
            </div>

            {/* Model Selector Pills */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['LOG REG', 'RF', 'XGBOOST'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedModel(m)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    selectedModel === m
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m} ({MODEL_METRICS_DATA[m].auc})
                </button>
              ))}
            </div>
          </div>

          {/* SVG ROC Curve */}
          <div className="h-56 w-full relative pt-2">
            <svg viewBox="0 0 400 180" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="rocGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="40" y1="20" x2="380" y2="20" stroke="#f1f5f9" strokeDasharray="3 3" />
              <line x1="40" y1="65" x2="380" y2="65" stroke="#f1f5f9" strokeDasharray="3 3" />
              <line x1="40" y1="110" x2="380" y2="110" stroke="#f1f5f9" strokeDasharray="3 3" />
              <line x1="40" y1="150" x2="380" y2="150" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="150" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* Diagonal Chance line */}
              <line x1="40" y1="150" x2="380" y2="20" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />

              {/* Dynamic ROC Curve based on model */}
              {selectedModel === 'XGBOOST' && (
                <>
                  <path
                    d="M 40,150 C 45,60 70,30 140,25 C 220,20 300,20 380,20 L 380,150 Z"
                    fill="url(#rocGrad)"
                  />
                  <path
                    d="M 40,150 C 45,60 70,30 140,25 C 220,20 300,20 380,20"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                  />
                </>
              )}

              {selectedModel === 'RF' && (
                <>
                  <path
                    d="M 40,150 C 55,80 95,45 160,35 C 240,30 320,25 380,20 L 380,150 Z"
                    fill="url(#rocGrad)"
                  />
                  <path
                    d="M 40,150 C 55,80 95,45 160,35 C 240,30 320,25 380,20"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                  />
                </>
              )}

              {selectedModel === 'LOG REG' && (
                <>
                  <path
                    d="M 40,150 C 70,105 130,70 200,55 C 270,40 330,30 380,20 L 380,150 Z"
                    fill="url(#rocGrad)"
                  />
                  <path
                    d="M 40,150 C 70,105 130,70 200,55 C 270,40 330,30 380,20"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                  />
                </>
              )}

              {/* Labels */}
              <text x="15" y="85" fill="#64748b" fontSize="10" fontWeight="bold" transform="rotate(-90 15,85)">
                TPR
              </text>
              <text x="190" y="170" fill="#64748b" fontSize="10" fontWeight="bold">
                False Positive Rate (FPR)
              </text>
            </svg>
          </div>
        </div>

        {/* Confusion Matrix (5 Cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-slate-900">Confusion Matrix</h2>
              <span className="text-[10px] font-mono font-bold text-slate-500">
                N = 48,520
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Actual vs Predicted classification results</p>

            <div className="grid grid-cols-2 gap-2 text-center text-xs font-medium">
              {/* True Negative */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">Pred: Genuine</span>
                <p className="text-lg font-bold text-slate-900 font-mono-num">45,210</p>
                <span className="text-[10px] text-emerald-600 font-semibold">True Negative (98.2%)</span>
              </div>

              {/* False Positive */}
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-amber-600">Pred: Fraud</span>
                <p className="text-lg font-bold text-amber-900 font-mono-num">845</p>
                <span className="text-[10px] text-amber-700 font-semibold">False Positive (1.8%)</span>
              </div>

              {/* False Negative */}
              <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-rose-600">Pred: Genuine</span>
                <p className="text-lg font-bold text-rose-900 font-mono-num">124</p>
                <span className="text-[10px] text-rose-700 font-semibold">False Negative (5.0%)</span>
              </div>

              {/* True Positive */}
              <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-xl space-y-1">
                <span className="text-[10px] uppercase font-bold text-blue-600">Pred: Fraud</span>
                <p className="text-lg font-bold text-blue-900 font-mono-num">2,341</p>
                <span className="text-[10px] text-blue-700 font-semibold">True Positive (95.0%)</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Optimal Decision Threshold: <strong>0.65</strong></span>
            <span className="text-blue-600 font-semibold">Cost-Weighted Loss</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Feature Importance & Explainable AI (SHAP) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Feature Importance (6 Cols) */}
        <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Feature Importance (Gini Gain)</h2>
            <p className="text-xs text-slate-500">Top weighted variables across XGBoost tree splits</p>
          </div>

          <div className="space-y-3 pt-1">
            {/* Amount Deviation */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">Transaction Amount Deviation</span>
                <span className="font-mono-num text-slate-900">0.85</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            {/* IP Geo Distance */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">IP Geo-Distance to Home</span>
                <span className="font-mono-num text-slate-900">0.72</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '72%' }} />
              </div>
            </div>

            {/* Time of Day */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">Time of Day Probability</span>
                <span className="font-mono-num text-slate-900">0.64</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '64%' }} />
              </div>
            </div>

            {/* Device Fingerprint Change */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">Device Fingerprint Change</span>
                <span className="font-mono-num text-slate-900">0.51</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '51%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Explainable AI (SHAP) Waterfall (6 Cols) */}
        <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Explainable AI (SHAP Attribution)</h2>
              <p className="text-xs text-slate-500">Local feature force plot for individual inference</p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded font-mono">
              Txn: #TX-9982A-F
            </span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500">Base Value: <strong>0.12</strong></span>
              <span className="text-rose-600 font-bold">Output f(x): 0.89 (FRAUD)</span>
            </div>

            {/* SHAP Waterfall Bar */}
            <div className="w-full h-7 rounded-lg overflow-hidden flex text-[10px] font-bold text-white font-mono shadow-xs">
              <div className="bg-blue-500 flex items-center justify-center px-1" style={{ width: '12%' }}>
                -0.05
              </div>
              <div className="bg-rose-500 flex items-center justify-center px-1" style={{ width: '42%' }}>
                +0.45 (IP Geo)
              </div>
              <div className="bg-rose-600 flex items-center justify-center px-1" style={{ width: '26%' }}>
                +0.22 (Amt)
              </div>
              <div className="bg-rose-700 flex items-center justify-center px-1" style={{ width: '20%' }}>
                +0.15 (Vel)
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pt-1">
              <div className="flex items-center gap-1 text-blue-600 font-medium">
                <span className="w-2 h-2 bg-blue-500 rounded-sm" />
                <span>Decreases Risk: Account Age (4 yrs)</span>
              </div>
              <div className="flex items-center gap-1 text-rose-600 font-medium">
                <span className="w-2 h-2 bg-rose-500 rounded-sm" />
                <span>Increases Risk: IP Geo &amp; Velocity</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Version History Modal */}
      {showVersionModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-1">Model Version History</h3>
            <p className="text-xs text-slate-500 mb-4">Deployment registry for fraud detection pipelines</p>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
                <div className="flex justify-between font-bold text-blue-900">
                  <span>XGBoost-Fraud-v4.2</span>
                  <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded">CURRENT</span>
                </div>
                <p className="text-slate-600 mt-1">AUC 0.97 • F1 93.3% • Deployed Today, 08:45 AM</p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>XGBoost-Fraud-v4.1</span>
                  <span className="text-[10px] text-slate-400">ARCHIVED</span>
                </div>
                <p className="text-slate-600 mt-1">AUC 0.95 • F1 92.7% • Deployed Oct 10, 2023</p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>RandomForest-v3.8</span>
                  <span className="text-[10px] text-slate-400">FALLBACK</span>
                </div>
                <p className="text-slate-600 mt-1">AUC 0.91 • F1 89.7% • Deployed Sep 15, 2023</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowVersionModal(false)}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
