import React, { useState } from 'react';
import { 
  Download, 
  Filter, 
  Search, 
  AlertTriangle, 
  ChevronRight, 
  ShieldAlert, 
  ExternalLink,
  User,
  ArrowRight,
  Shield,
  X
} from 'lucide-react';
import { CustomerProfile, NavTab } from '../../types';

interface CustomersViewProps {
  customers: CustomerProfile[];
  onSelectCustomer: (cust: CustomerProfile) => void;
  onFilterTransactionsByCustomer: (customerName: string) => void;
  onTabChange: (tab: NavTab) => void;
}

export const CustomersView: React.FC<CustomersViewProps> = ({
  customers,
  onSelectCustomer,
  onFilterTransactionsByCustomer,
  onTabChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'High Risk' | 'Medium Risk' | 'Low Risk'>('all');
  const [search, setSearch] = useState('');
  const [selectedCustomerModal, setSelectedCustomerModal] = useState<CustomerProfile | null>(null);

  const filtered = customers.filter(c => {
    const matchCat = selectedCategory === 'all' || c.riskCategory === selectedCategory;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const highRiskProfiles = customers.filter(c => c.riskScore >= 80).sort((a, b) => b.riskScore - a.riskScore);

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["ID,Name,TxCount,TotalVolume30D,FraudHistory,RiskScore,RiskCategory"]
      .concat(filtered.map(c => `${c.id},"${c.name}",${c.txCount},${c.totalVolume30d},${c.fraudHistory},${c.riskScore},${c.riskCategory}`))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `customer_risk_directory_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Customer Risk Assessment</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor and evaluate customer risk profiles based on AI-driven behavioral analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export List</span>
          </button>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {(['all', 'High Risk', 'Medium Risk', 'Low Risk'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers..."
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
        </div>
      </div>

      {/* Main Grid: Customer Directory (Left) + Attention Required / Top 5 (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Customer Directory Table (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">Customer Directory</span>
            <span className="text-xs text-slate-400">
              Showing 1-{filtered.length} of 2,451
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Customer ID</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Tx Count</th>
                  <th className="py-3 px-4">Total Vol (30D)</th>
                  <th className="py-3 px-4">Fraud Hist.</th>
                  <th className="py-3 px-4">Risk Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-medium">
                {filtered.map((cust) => (
                  <tr
                    key={cust.id}
                    onClick={() => setSelectedCustomerModal(cust)}
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-4 font-mono font-semibold text-blue-600">
                      {cust.id}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-[11px] flex items-center justify-center shrink-0">
                          {cust.initials}
                        </div>
                        <span className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {cust.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">
                      {cust.txCount}
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">
                      ${cust.totalVolume30d.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-4 font-mono">
                      <span className={`font-semibold ${cust.fraudHistory > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                        {cust.fraudHistory} incidents
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                        cust.riskCategory === 'High Risk'
                          ? 'bg-rose-100 text-rose-700'
                          : cust.riskCategory === 'Medium Risk'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        Score: {cust.riskScore}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onFilterTransactionsByCustomer(cust.name);
                          onTabChange('transactions');
                        }}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                        title="View user transactions"
                      >
                        Transactions →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Attention Required Banner & Top 5 High-Risk (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Attention Required Banner Card */}
          <div className="bg-gradient-to-br from-rose-500 to-rose-600 text-white p-5 rounded-2xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-100 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                Attention Required
              </span>
              <span className="text-3xl font-extrabold font-mono-num">24</span>
            </div>
            <p className="text-xs text-rose-100 leading-relaxed">
              AI models have identified an increase in high-risk activity across these accounts in the last 24 hours.
            </p>
          </div>

          {/* Top 5 High-Risk Profiles Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Top High-Risk Profiles
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-rose-100 text-rose-700 rounded-full">
                Live Intercept
              </span>
            </div>

            <div className="space-y-3">
              {highRiskProfiles.slice(0, 4).map((profile) => (
                <div
                  key={profile.id}
                  onClick={() => setSelectedCustomerModal(profile)}
                  className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200/60 transition-all cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 font-bold text-[10px] flex items-center justify-center">
                        {profile.initials}
                      </div>
                      <span className="text-xs font-bold text-slate-900">{profile.name}</span>
                    </div>
                    <span className="text-xs font-bold text-rose-600 font-mono-num">
                      Score {profile.riskScore}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-tight">
                    {profile.flagReason || 'Unusual cross-border pattern detected.'}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedCategory('High Risk')}
              className="w-full text-center text-xs font-semibold text-blue-600 hover:text-blue-700 pt-1 block"
            >
              View All High Risk Accounts →
            </button>
          </div>
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomerModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                  {selectedCustomerModal.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{selectedCustomerModal.name}</h3>
                  <p className="text-xs text-slate-500 font-mono">{selectedCustomerModal.id} • {selectedCustomerModal.accountType}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCustomerModal(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3.5 text-xs text-slate-600">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/60 font-mono-num">
                <div>
                  <span className="text-[11px] text-slate-400 block font-sans">Risk Score</span>
                  <span className={`text-base font-bold ${selectedCustomerModal.riskScore >= 70 ? 'text-rose-600' : 'text-slate-800'}`}>
                    {selectedCustomerModal.riskScore} / 100
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-sans">30-Day Volume</span>
                  <span className="text-base font-bold text-slate-900">
                    ${selectedCustomerModal.totalVolume30d.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Email Address</span>
                  <span className="font-semibold text-slate-800">{selectedCustomerModal.email}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Phone Contact</span>
                  <span className="font-semibold text-slate-800">{selectedCustomerModal.phone}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Account Age</span>
                  <span className="font-semibold text-slate-800">{selectedCustomerModal.accountAge}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Fraud Flag History</span>
                  <span className="font-bold text-rose-600">{selectedCustomerModal.fraudHistory} recorded occurrences</span>
                </div>
              </div>

              {selectedCustomerModal.flagReason && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs">
                  <strong>AI Heuristic Flag:</strong> {selectedCustomerModal.flagReason}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  const custName = selectedCustomerModal.name;
                  setSelectedCustomerModal(null);
                  onFilterTransactionsByCustomer(custName);
                  onTabChange('transactions');
                }}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Inspect Customer Transactions →
              </button>

              <button
                onClick={() => setSelectedCustomerModal(null)}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors"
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
