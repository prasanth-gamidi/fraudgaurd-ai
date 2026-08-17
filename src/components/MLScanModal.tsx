import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, ShieldAlert, Sparkles, X, RefreshCw } from 'lucide-react';

interface MLScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanComplete: () => void;
}

export const MLScanModal: React.FC<MLScanModalProps> = ({ isOpen, onClose, onScanComplete }) => {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    'Ingesting real-time transaction buffer (14,290 items)...',
    'Extracting 42 behavioral & geospatial feature vectors...',
    'Evaluating against XGBoost-Fraud-v4.2 ensemble...',
    'Cross-referencing global IP reputation & TOR exit nodes...',
    'Generating SHAP explainability attribution weights...',
    'Scan complete! 3 high-risk anomalies isolated and queued.'
  ];

  useEffect(() => {
    if (!isOpen) {
      setStep(0);
      setProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + 5;
        if (next >= 20 && next < 40) setStep(1);
        else if (next >= 40 && next < 60) setStep(2);
        else if (next >= 60 && next < 80) setStep(3);
        else if (next >= 80 && next < 100) setStep(4);
        else if (next >= 100) {
          setStep(5);
          setTimeout(() => onScanComplete(), 800);
        }
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Neural Network Risk Scan</h3>
              <p className="text-xs text-slate-500">Model: XGBoost-Fraud-v4.2 Production</p>
            </div>
          </div>
          {progress >= 100 && (
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="py-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-700">{steps[step]}</span>
            <span className="text-blue-600 font-mono-num">{progress}%</span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-150 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="bg-[#0b1329] rounded-xl p-4 text-xs font-mono text-slate-300 space-y-1.5 max-h-36 overflow-y-auto">
            <div className="text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> [OK] Gateway connection active
            </div>
            {progress >= 20 && (
              <div className="text-blue-400">
                &gt; Feature vector normalization complete (μ=0, σ=1)
              </div>
            )}
            {progress >= 50 && (
              <div className="text-amber-400 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> [FLAG] Velocity spike detected in CUST-992-UN
              </div>
            )}
            {progress >= 80 && (
              <div className="text-rose-400 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> [ALERT] IP Geolocation mismatch on TX-88392-A
              </div>
            )}
            {progress >= 100 && (
              <div className="text-emerald-400 flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5" /> [SCAN COMPLETE] Real-time queues synchronized.
              </div>
            )}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            disabled={progress < 100}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            {progress < 100 ? 'Scanning...' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
