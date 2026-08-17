import React, { useState } from 'react';
import { NavTab, Transaction, CustomerProfile, AlertItem } from './types';
import { INITIAL_TRANSACTIONS, INITIAL_CUSTOMERS, INITIAL_ALERTS } from './data/mockData';
import { LoginScreen } from './components/LoginScreen';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { DashboardView } from './components/views/DashboardView';
import { TransactionsView } from './components/views/TransactionsView';
import { TransactionDetailView } from './components/views/TransactionDetailView';
import { CustomersView } from './components/views/CustomersView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { AIPerformanceView } from './components/views/AIPerformanceView';
import { AlertsView } from './components/views/AlertsView';
import { ReportsView } from './components/views/ReportsView';
import { SettingsView } from './components/views/SettingsView';
import { MLScanModal } from './components/MLScanModal';
import { RuleManagerModal } from './components/RuleManagerModal';

export const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [customers, setCustomers] = useState<CustomerProfile[]>(INITIAL_CUSTOMERS);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  
  // Selected transaction for detail view (default to the featured review item TX-88392-A)
  const defaultReviewTxn = INITIAL_TRANSACTIONS.find(t => t.id === '#TX-88392-A') || INITIAL_TRANSACTIONS[0];
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction>(defaultReviewTxn);

  // Global search & filters
  const [globalSearch, setGlobalSearch] = useState('');
  const [transactionsFilter, setTransactionsFilter] = useState('');

  // Modals
  const [showMLScan, setShowMLScan] = useState(false);
  const [showRuleManager, setShowRuleManager] = useState(false);

  // Update status handler for transactions
  const handleUpdateTransactionStatus = (txnId: string, newStatus: 'GENUINE' | 'FRAUD') => {
    setTransactions(prev => prev.map(t => {
      if (t.id === txnId) {
        return {
          ...t,
          status: newStatus,
          riskScore: newStatus === 'GENUINE' ? 5 : 98
        };
      }
      return t;
    }));

    if (selectedTransaction.id === txnId) {
      setSelectedTransaction(prev => ({
        ...prev,
        status: newStatus,
        riskScore: newStatus === 'GENUINE' ? 5 : 98
      }));
    }
  };

  const handleFilterTransactionsByCustomer = (customerName: string) => {
    setTransactionsFilter(customerName);
    setActiveTab('transactions');
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-row">
      {/* Left Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          if (tab === 'transactions') {
            setTransactionsFilter('');
          }
        }}
        onLogout={() => setIsAuthenticated(false)}
        alertCount={alerts.filter(a => a.status === 'active').length}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Header */}
        <TopHeader
          onTabChange={setActiveTab}
          onLogout={() => setIsAuthenticated(false)}
          alerts={alerts}
          searchQuery={globalSearch}
          onSearchChange={setGlobalSearch}
          placeholder={
            activeTab === 'transactions' 
              ? 'Search transactions by ID, cardholder, merchant, amount...' 
              : activeTab === 'customers' 
              ? 'Search customers by name, account ID, company...' 
              : 'Search transactions, alerts, risk scores, models...'
          }
        />

        {/* Dynamic Main Workspace Container */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              transactions={transactions}
              onTabChange={setActiveTab}
              onSelectTransaction={(txn) => {
                setSelectedTransaction(txn);
                setActiveTab('transaction-detail');
              }}
              onRunScan={() => setShowMLScan(true)}
            />
          )}

          {activeTab === 'transactions' && (
            <TransactionsView
              transactions={transactions}
              onSelectTransaction={(txn) => {
                setSelectedTransaction(txn);
                setActiveTab('transaction-detail');
              }}
              onTabChange={setActiveTab}
              onOpenRuleManager={() => setShowRuleManager(true)}
              initialFilter={transactionsFilter || globalSearch}
            />
          )}

          {activeTab === 'transaction-detail' && (
            <TransactionDetailView
              transaction={selectedTransaction}
              onBack={() => setActiveTab('transactions')}
              onUpdateStatus={handleUpdateTransactionStatus}
              onTabChange={setActiveTab}
            />
          )}

          {activeTab === 'customers' && (
            <CustomersView
              customers={customers}
              onSelectCustomer={(cust) => {
                // Filter transactions by customer
                handleFilterTransactionsByCustomer(cust.name);
              }}
              onFilterTransactionsByCustomer={handleFilterTransactionsByCustomer}
              onTabChange={setActiveTab}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView onTabChange={setActiveTab} />
          )}

          {activeTab === 'ai-performance' && (
            <AIPerformanceView onTabChange={setActiveTab} />
          )}

          {activeTab === 'alerts' && (
            <AlertsView
              alerts={alerts}
              onTabChange={setActiveTab}
              onSelectCustomerByName={handleFilterTransactionsByCustomer}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView onTabChange={setActiveTab} />
          )}

          {activeTab === 'settings' && (
            <SettingsView onTabChange={setActiveTab} />
          )}
        </main>
      </div>

      {/* Real-time ML Scan Modal */}
      <MLScanModal
        isOpen={showMLScan}
        onClose={() => setShowMLScan(false)}
        onScanComplete={() => {
          // Add a freshly intercepted suspicious item
        }}
      />

      {/* Rule Manager Modal */}
      <RuleManagerModal
        isOpen={showRuleManager}
        onClose={() => setShowRuleManager(false)}
      />
    </div>
  );
};

export default App;
