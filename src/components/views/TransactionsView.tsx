import React, { useState, useMemo } from 'react';
import { 
  Download, 
  Sliders, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert,
  ArrowUpDown,
  Filter
} from 'lucide-react';
import { Transaction, NavTab } from '../../types';

interface TransactionsViewProps {
  transactions: Transaction[];
  onSelectTransaction: (txn: Transaction) => void;
  onTabChange: (tab: NavTab) => void;
  onOpenRuleManager: () => void;
  initialFilter?: string;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onSelectTransaction,
  onTabChange,
  onOpenRuleManager,
  initialFilter = '',
}) => {
  const [search, setSearch] = useState(initialFilter);
  const [selectedRisk, setSelectedRisk] = useState<string>('all');
  const [selectedMethod, setSelectedMethod] = useState<string>('all');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('24h');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<'amount' | 'riskScore' | 'dateTime'>('riskScore');
  const [sortAsc, setSortAsc] = useState(false);

  // Filtered transactions
  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchSearch = 
        t.id.toLowerCase().includes(search.toLowerCase()) ||
        t.customerName.toLowerCase().includes(search.toLowerCase()) ||
        t.location.toLowerCase().includes(search.toLowerCase()) ||
        t.customerId.toLowerCase().includes(search.toLowerCase());

      const matchRisk = 
        selectedRisk === 'all' ||
        (selectedRisk === 'high' && t.riskScore >= 70) ||
        (selectedRisk === 'medium' && t.riskScore >= 31 && t.riskScore < 70) ||
        (selectedRisk === 'low' && t.riskScore <= 30);

      const matchMethod = 
        selectedMethod === 'all' || 
        t.method.toLowerCase().includes(selectedMethod.toLowerCase());

      return matchSearch && matchRisk && matchMethod;
    }).sort((a, b) => {
      if (sortField === 'amount') {
        return sortAsc ? a.amount - b.amount : b.amount - a.amount;
      }
      if (sortField === 'riskScore') {
        return sortAsc ? a.riskScore - b.riskScore : b.riskScore - a.riskScore;
      }
      return sortAsc ? a.dateTime.localeCompare(b.dateTime) : b.dateTime.localeCompare(a.dateTime);
    });
  }, [transactions, search, selectedRisk, selectedMethod, sortField, sortAsc]);

  const itemsPerPage = 8;
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["ID,Customer,Amount,DateTime,Location,Method,RiskScore,Status"]
      .concat(filtered.map(t => `${t.id},"${t.customerName}",${t.amount},"${t.dateTime}","${t.location}","${t.method}",${t.riskScore},${t.status}`))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `transactions_log_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSort = (field: 'amount' | 'riskScore' | 'dateTime') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Transaction Monitoring</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time analysis and risk assessment of global payment streams.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export Log</span>
          </button>

          <button
            onClick={onOpenRuleManager}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 shadow-xs shadow-blue-600/20 transition-colors cursor-pointer"
          >
            <Sliders className="w-4 h-4" />
            <span>Manage Rules</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ID, customer, location..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
          </div>

          {/* Date Range */}
          <div>
            <select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:bg-white focus:outline-none"
            >
              <option value="24h">Date Range: Last 24 Hours</option>
              <option value="7d">Date Range: Last 7 Days</option>
              <option value="30d">Date Range: Last 30 Days</option>
              <option value="all">Date Range: All History</option>
            </select>
          </div>

          {/* Risk Level */}
          <div>
            <select
              value={selectedRisk}
              onChange={(e) => setSelectedRisk(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:bg-white focus:outline-none"
            >
              <option value="all">Risk Level: All Levels</option>
              <option value="high">High Risk (71 - 100)</option>
              <option value="medium">Medium Risk (31 - 70)</option>
              <option value="low">Low Risk (0 - 30)</option>
            </select>
          </div>

          {/* Payment Method */}
          <div>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:bg-white focus:outline-none"
            >
              <option value="all">Payment Method: All</option>
              <option value="wire">Wire Transfer</option>
              <option value="credit">Credit Card</option>
              <option value="crypto">Crypto (BTC)</option>
              <option value="ach">ACH Credit</option>
              <option value="debit">Debit Card</option>
            </select>
          </div>
        </div>

        {/* Active Filters Pill Bar */}
        {(selectedRisk !== 'all' || selectedMethod !== 'all' || search) && (
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100 flex-wrap">
            <span className="text-[11px] font-semibold text-slate-400">Active Filters:</span>
            {selectedRisk !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium">
                Risk: {selectedRisk.toUpperCase()}
                <button onClick={() => setSelectedRisk('all')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedMethod !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium">
                Method: {selectedMethod}
                <button onClick={() => setSelectedMethod('all')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {search && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                "{search}"
                <button onClick={() => setSearch('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            <button
              onClick={() => {
                setSelectedRisk('all');
                setSelectedMethod('all');
                setSearch('');
              }}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold ml-2"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Main Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">TX ID</th>
                <th className="py-3 px-4">Customer</th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                  onClick={() => handleSort('amount')}
                >
                  <div className="flex items-center gap-1">
                    <span>Amount</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                  onClick={() => handleSort('dateTime')}
                >
                  <div className="flex items-center gap-1">
                    <span>Date / Time</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Method</th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-slate-800"
                  onClick={() => handleSort('riskScore')}
                >
                  <div className="flex items-center gap-1">
                    <span>Risk Score</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No transactions matching the selected filters.
                  </td>
                </tr>
              ) : (
                paginated.map((txn) => (
                  <tr
                    key={txn.id}
                    onClick={() => {
                      onSelectTransaction(txn);
                      onTabChange('transaction-detail');
                    }}
                    className="hover:bg-slate-50/90 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-4 font-mono font-semibold text-blue-600 group-hover:underline">
                      {txn.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900">{txn.customerName}</p>
                      <p className="text-[11px] text-slate-400 font-mono">{txn.customerId}</p>
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">
                      ${txn.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                      {txn.dateTime}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {txn.location}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {txn.method}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                        txn.riskScore >= 70 
                          ? 'bg-rose-100 text-rose-700' 
                          : txn.riskScore >= 31
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {txn.riskScore} / 100
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        txn.status === 'BLOCKED'
                          ? 'bg-slate-900 text-white'
                          : txn.status === 'FRAUD'
                          ? 'bg-rose-600 text-white'
                          : txn.status === 'UNDER_REVIEW'
                          ? 'bg-amber-100 text-amber-800'
                          : txn.status === 'SUSPICIOUS'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {txn.status.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing <strong className="text-slate-800">{paginated.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}</strong> to{' '}
            <strong className="text-slate-800">{Math.min(currentPage * itemsPerPage, filtered.length)}</strong> of{' '}
            <strong className="text-slate-800">{filtered.length}</strong> transactions
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-7 h-7 rounded-lg font-semibold text-xs transition-colors ${
                  currentPage === i + 1
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
