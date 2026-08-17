import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Cpu, 
  Sliders, 
  Check, 
  Globe, 
  ShieldCheck, 
  Plus, 
  RefreshCw, 
  Smartphone,
  Save,
  Key
} from 'lucide-react';
import { NavTab } from '../../types';

interface SettingsViewProps {
  onTabChange: (tab: NavTab) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onTabChange }) => {
  const [activeSubSection, setActiveSubSection] = useState<'preferences' | 'profile' | 'security'>('preferences');
  const [modelMode, setModelMode] = useState<'Aggressive' | 'Balanced'>('Aggressive');
  const [txRetention, setTxRetention] = useState('180 Days (Compliance Req)');
  const [auditRetention, setAuditRetention] = useState('60 Days');
  const [autoBlockThreshold, setAutoBlockThreshold] = useState(85);
  const [globalPayActive, setGlobalPayActive] = useState(true);
  const [crmWebhookActive, setCrmWebhookActive] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  // Profile states
  const [name, setName] = useState('Alice Smith');
  const [email, setEmail] = useState('alice.smith@fraudguard.internal');
  const [role, setRole] = useState('Senior Risk Analyst');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Toast Feedback */}
      {savedToast && (
        <div className="p-3 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xl flex items-center justify-between animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Settings and system parameters successfully updated.</span>
          </div>
          <button onClick={() => setSavedToast(false)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Settings</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your account, preferences, and system configurations.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs shadow-blue-600/20 transition-colors cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Main 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Profile Card, Sub-Nav, Current Session (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* User Profile Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-3.5">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80"
              alt="Alice Smith"
              className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500/30"
              referrerPolicy="no-referrer"
            />
            <div>
              <h2 className="text-sm font-bold text-slate-900">{name}</h2>
              <p className="text-xs text-slate-500">{role}</p>
              <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                Institutional Admin
              </span>
            </div>
          </div>

          {/* Sub Navigation */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden p-2 space-y-1">
            <button
              onClick={() => setActiveSubSection('preferences')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeSubSection === 'preferences'
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>System Preferences (Models & Integrations)</span>
            </button>

            <button
              onClick={() => setActiveSubSection('profile')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeSubSection === 'profile'
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Personal Information</span>
            </button>

            <button
              onClick={() => setActiveSubSection('security')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                activeSubSection === 'security'
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>Security (Password & 2FA)</span>
            </button>
          </div>

          {/* Current Session Card */}
          <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Current Session
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                ACTIVE
              </span>
            </div>
            <div className="text-xs text-slate-600 space-y-1 font-mono">
              <p>IP: 192.168.1.105 (Secure Corp Subnet)</p>
              <p>Location: New York, USA</p>
              <p className="text-[11px] text-slate-400">Authenticated via Hardware FIDO2 Token</p>
            </div>
          </div>
        </div>

        {/* Right Column: Settings Content (8 Cols) */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
          {activeSubSection === 'preferences' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-900">System Preferences</h2>
                <p className="text-xs text-slate-500">Configure core analytical models and data handling.</p>
              </div>

              {/* ML Model Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  ML Model Selection
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* High Recall Card */}
                  <div
                    onClick={() => setModelMode('Aggressive')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      modelMode === 'Aggressive'
                        ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">High Recall (Aggressive)</span>
                      {modelMode === 'Aggressive' && (
                        <div className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">
                          ✓
                        </div>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Catches more edge cases with slightly higher false positives. Recommended for high-threat environments.
                    </p>
                  </div>

                  {/* Balanced Card */}
                  <div
                    onClick={() => setModelMode('Balanced')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      modelMode === 'Balanced'
                        ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">Balanced (Standard)</span>
                      {modelMode === 'Balanced' && (
                        <div className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">
                          ✓
                        </div>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Optimizes F1 score to minimize customer checkout friction while preserving high interception rate.
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Retention */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Transaction Logs Retention
                  </label>
                  <select
                    value={txRetention}
                    onChange={(e) => setTxRetention(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:bg-white focus:outline-none"
                  >
                    <option>180 Days (Compliance Req)</option>
                    <option>365 Days (1 Year Audit)</option>
                    <option>7 Years (Statutory)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Raw Audit Trails
                  </label>
                  <select
                    value={auditRetention}
                    onChange={(e) => setAuditRetention(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:bg-white focus:outline-none"
                  >
                    <option>60 Days</option>
                    <option>90 Days</option>
                    <option>180 Days</option>
                  </select>
                </div>
              </div>

              {/* Alert Threshold Slider */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800">
                    Auto-Block Risk Score Threshold
                  </label>
                  <span className="text-sm font-bold font-mono text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                    {autoBlockThreshold}+ / 100
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="99"
                  value={autoBlockThreshold}
                  onChange={(e) => setAutoBlockThreshold(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Transactions evaluated with an AI risk score equal to or exceeding {autoBlockThreshold} will be immediately intercepted and declined prior to settlement.
                </p>
              </div>

              {/* API Integrations */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    API Integrations
                  </span>
                  <button
                    onClick={() => setSavedToast(true)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add New Integration
                  </button>
                </div>

                <div className="space-y-2.5">
                  {/* GlobalPay */}
                  <div className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">GlobalPay Gateway</p>
                      <p className="text-[11px] text-slate-500">Live webhook stream • Last sync: 2 mins ago</p>
                    </div>
                    <button
                      onClick={() => setGlobalPayActive(!globalPayActive)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        globalPayActive ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          globalPayActive ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Internal CRM Webhook */}
                  <div className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">Internal CRM Webhook</p>
                      <p className="text-[11px] text-slate-500">Status: {crmWebhookActive ? 'Connected' : 'Disconnected'}</p>
                    </div>
                    <button
                      onClick={() => setCrmWebhookActive(!crmWebhookActive)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        crmWebhookActive ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          crmWebhookActive ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubSection === 'profile' && (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-900">Personal Information</h2>
                <p className="text-xs text-slate-500">Update your institutional identity and role credentials.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Corporate Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700"
              >
                Update Profile
              </button>
            </form>
          )}

          {activeSubSection === 'security' && (
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-900">Security &amp; 2FA</h2>
                <p className="text-xs text-slate-500">Manage credentials and zero-trust authentication.</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-900">Two-Factor Authentication (FIDO2)</p>
                  <p className="text-[11px] text-emerald-600 font-semibold">Enabled &amp; Verified</p>
                </div>
                <button
                  onClick={() => setSavedToast(true)}
                  className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
                >
                  Manage Keys
                </button>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-900">Master Password</p>
                  <p className="text-[11px] text-slate-500">Last changed 24 days ago</p>
                </div>
                <button
                  onClick={() => setSavedToast(true)}
                  className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
                >
                  Change Password
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
