import React, { useState } from 'react';
import { Sliders, Plus, Check, X, Shield, AlertTriangle, Trash2 } from 'lucide-react';

interface RuleManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RuleManagerModal: React.FC<RuleManagerModalProps> = ({ isOpen, onClose }) => {
  const [rules, setRules] = useState([
    { id: '1', name: 'Velocity Check (Multi-Geo Login)', category: 'Geospatial', threshold: '4,000 miles in 30 mins', active: true, action: 'Auto-Hold' },
    { id: '2', name: 'Rapid Transactions Velocity (>3 in 5m)', category: 'Transaction', threshold: '> 3 txns / 5 mins', active: true, action: 'Score +35' },
    { id: '3', name: 'High-Value Outbound Wire (> $50,000)', category: 'AML / Amount', threshold: 'Amount > $50,000', active: true, action: 'Queue Review' },
    { id: '4', name: 'Known TOR Exit Node or Commercial VPN', category: 'Device / IP', threshold: 'IP matches threat DB', active: true, action: 'Score +45' },
    { id: '5', name: 'CVV Mismatch Followed by Success', category: 'Card Not Present', threshold: 'CVV Fail within 10m', active: false, action: 'Score +25' },
  ]);

  const [newRuleName, setNewRuleName] = useState('');
  const [newCategory, setNewCategory] = useState('Transaction');
  const [newAction, setNewAction] = useState('Queue Review');
  const [showAddForm, setShowAddForm] = useState(false);

  if (!isOpen) return null;

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;
    setRules([
      ...rules,
      {
        id: Date.now().toString(),
        name: newRuleName,
        category: newCategory,
        threshold: 'Custom parameter set',
        active: true,
        action: newAction,
      }
    ]);
    setNewRuleName('');
    setShowAddForm(false);
  };

  const toggleRule = (id: string) => {
    setRules(rules.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const deleteRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Fraud Engine Rule Management</h3>
              <p className="text-xs text-slate-500">Define deterministic heuristics alongside ML model</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 max-h-[420px] overflow-y-auto space-y-3">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                rule.active ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-50 border-slate-200/60 opacity-60'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">{rule.name}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {rule.category}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  <span>Threshold: <strong className="text-slate-700">{rule.threshold}</strong></span>
                  <span>•</span>
                  <span>Action: <strong className="text-blue-600">{rule.action}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleRule(rule.id)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    rule.active ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      rule.active ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>

                <button
                  onClick={() => deleteRule(rule.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 rounded-md transition-colors"
                  title="Remove Rule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {showAddForm ? (
            <form onSubmit={handleAddRule} className="p-4 bg-slate-50 rounded-xl border border-blue-200 space-y-3">
              <h4 className="text-xs font-bold text-slate-900">Define New Heuristic Rule</h4>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Rule Name & Condition</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Device MAC change within active session"
                  value={newRuleName}
                  onChange={(e) => setNewRuleName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                  >
                    <option>Transaction</option>
                    <option>Geospatial</option>
                    <option>Device / IP</option>
                    <option>AML / Amount</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Action</label>
                  <select
                    value={newAction}
                    onChange={(e) => setNewAction(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                  >
                    <option>Queue Review</option>
                    <option>Auto-Hold</option>
                    <option>Score +30</option>
                    <option>Force 2FA</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg"
                >
                  Save Rule
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full py-2.5 border border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50/50 rounded-xl text-xs font-semibold text-blue-600 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add New Heuristic Rule
            </button>
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            <strong>{rules.filter(r => r.active).length}</strong> rules actively evaluated
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
