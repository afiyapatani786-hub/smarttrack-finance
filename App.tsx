
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Plus, 
  Download, 
  ShieldCheck,
  Calendar,
  LayoutDashboard,
  PieChart as PieChartIcon,
  Trash2,
  Save,
  Wallet as WalletIcon,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { TimeFilter, Transaction } from './types';
import Header from './components/Header';
import DashboardCards from './components/DashboardCards';
import FilterControls from './components/FilterControls';
import EntryTable from './components/EntryTable';
import Analytics from './components/Analytics';
import AIAssistant from './components/AIAssistant';
import { loadData, saveData, resetData } from './services/storage';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<TimeFilter>(TimeFilter.MONTHLY);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'entries' | 'reports'>('dashboard');
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showAI, setShowAI] = useState(false);

  useEffect(() => {
    const savedData = loadData();
    if (savedData && Array.isArray(savedData)) {
      setTransactions(savedData);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      setIsSaving(true);
      saveData(transactions);
      const timer = setTimeout(() => setIsSaving(false), 800);
      return () => clearTimeout(timer);
    }
  }, [transactions, isInitialized]);

  const allTimeTotals = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      const inc = typeof curr.income === 'number' && !isNaN(curr.income) ? curr.income : 0;
      const out = typeof curr.outcome === 'number' && !isNaN(curr.outcome) ? curr.outcome : 0;
      return {
        income: acc.income + inc,
        outcome: acc.outcome + out,
        savings: acc.savings + (inc - out)
      };
    }, { income: 0, outcome: 0, savings: 0 });
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    const sorted = [...transactions].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      const dateDiff = dateB - dateA;
      if (dateDiff !== 0) return dateDiff;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    
    return sorted.filter(t => {
      const tDate = new Date(t.date);
      if (isNaN(tDate.getTime())) return true;

      switch (filter) {
        case TimeFilter.TODAY:
          return tDate.toDateString() === now.toDateString();
        case TimeFilter.WEEKLY:
          const weekAgo = new Date();
          weekAgo.setDate(now.getDate() - 7);
          return tDate >= weekAgo;
        case TimeFilter.MONTHLY:
          return tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
        case TimeFilter.YEARLY:
          return tDate.getFullYear() === now.getFullYear();
        default:
          return true;
      }
    });
  }, [transactions, filter]);

  const periodTotals = useMemo(() => {
    return filteredTransactions.reduce((acc, curr) => {
      const inc = typeof curr.income === 'number' && !isNaN(curr.income) ? curr.income : 0;
      const out = typeof curr.outcome === 'number' && !isNaN(curr.outcome) ? curr.outcome : 0;
      return {
        income: acc.income + inc,
        outcome: acc.outcome + out
      };
    }, { income: 0, outcome: 0 });
  }, [filteredTransactions]);

  const addTransaction = useCallback(() => {
    const newId = crypto.randomUUID ? crypto.randomUUID() : (Math.random().toString(36).substring(2, 15) + Date.now().toString(36));
    const newEntry: Transaction = {
      id: newId,
      date: new Date().toISOString().split('T')[0],
      income: 0,
      incomeDesc: '',
      outcome: 0,
      outcomeDesc: '',
      category: 'General',
      createdAt: Date.now()
    };
    setTransactions(prev => [newEntry, ...prev]);
    setActiveTab('entries');
  }, []);

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTransaction = (id: string) => {
    if (confirm('Permanently delete this entry?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleReset = () => {
    if (confirm('Wipe all local data? This cannot be undone.')) {
      resetData();
      setTransactions([]);
    }
  };

  const handleExport = () => {
    if (transactions.length === 0) return alert("No data to export");
    const headers = "Date,Category,Income,Income Desc,Outcome,Outcome Desc\n";
    const rows = transactions.map(t => `${t.date},${t.category},${t.income},"${(t.incomeDesc || '').replace(/"/g, '""')}",${t.outcome},"${(t.outcomeDesc || '').replace(/"/g, '""')}"`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance_ledger_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-100 bg-[#fbfcfd]">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-3 text-indigo-700 bg-white px-5 py-3 rounded-[1.25rem] border border-indigo-50 shadow-sm">
            <WalletIcon size={20} className="text-indigo-500" />
            <span className="font-bold text-lg tracking-tight">Total Balance: ${allTimeTotals.savings.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          
          <div className="flex items-center space-x-4">
            {isSaving && (
              <div className="flex items-center text-slate-400 text-[10px] font-black tracking-widest uppercase animate-pulse">
                <Save size={12} className="mr-1.5" /> SECURE SAVING
              </div>
            )}
            <button 
              onClick={() => setShowAI(true)}
              className="flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-5 py-3 rounded-2xl font-bold hover:bg-indigo-100 transition-all border border-indigo-100"
            >
              <Sparkles size={18} />
              <span>Ask AI Consultant</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 bg-white p-1.5 rounded-[1.5rem] shadow-sm border border-slate-100 w-fit">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'dashboard' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <LayoutDashboard size={20} />
            <span>Overview</span>
          </button>
          <button 
            onClick={() => setActiveTab('entries')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'entries' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Plus size={20} />
            <span>Professional Ledger</span>
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'reports' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <PieChartIcon size={20} />
            <span>Insights</span>
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="bg-white rounded-[3rem] p-12 md:p-24 text-center border border-slate-100 shadow-sm animate-in fade-in zoom-in-95 duration-700">
            <div className="max-w-md mx-auto">
              <div className="bg-indigo-50 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                <WalletIcon size={40} className="text-indigo-600" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Enterprise-Grade Ledger.</h2>
              <p className="text-slate-500 font-medium text-lg mb-10">Start tracking your household income and expenses with professional precision.</p>
              <button 
                onClick={addTransaction}
                className="bg-indigo-600 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 flex items-center gap-3 mx-auto active:scale-95"
              >
                Open First Ledger Entry <ArrowRight size={24} />
              </button>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <FilterControls activeFilter={filter} onFilterChange={setFilter} />
                <DashboardCards income={periodTotals.income} outcome={periodTotals.outcome} totalBalance={allTimeTotals.savings} />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                    <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                      <PieChartIcon className="text-indigo-600 mr-2" size={24} />
                      {filter} Allocation
                    </h3>
                    <Analytics transactions={filteredTransactions} />
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-slate-800 flex items-center">
                        <Calendar className="text-indigo-600 mr-2" size={24} />
                        Recent Activity
                      </h3>
                      <button onClick={() => setActiveTab('entries')} className="text-indigo-600 text-sm font-bold hover:underline">View Ledger</button>
                    </div>
                    <div className="space-y-3">
                      {filteredTransactions.slice(0, 8).map(t => (
                        <div key={t.id} className="flex justify-between items-center p-5 bg-slate-50 rounded-[1.5rem] border border-transparent hover:border-slate-200 transition-all group">
                          <div className="max-w-[70%]">
                            <p className="font-bold text-slate-800 leading-tight group-hover:text-indigo-700 transition-colors truncate">
                              {t.income > 0 ? t.incomeDesc : t.outcomeDesc || 'Unnamed Entry'}
                            </p>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{t.date} • {t.category}</p>
                          </div>
                          <p className={`font-black text-lg ${t.income > t.outcome ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {t.income >= t.outcome ? `+$${(t.income - t.outcome).toLocaleString()}` : `-$${(t.outcome - t.income).toLocaleString()}`}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'entries' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Professional Ledger</h2>
                    <p className="text-slate-500 font-medium">Dual-stream tracking for precise financial management.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <FilterControls activeFilter={filter} onFilterChange={setFilter} compact />
                    <button 
                      onClick={addTransaction}
                      className="flex items-center space-x-2 bg-indigo-600 text-white px-8 py-4 rounded-[1.5rem] font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
                    >
                      <Plus size={24} />
                      <span>NEW ENTRY</span>
                    </button>
                  </div>
                </div>

                <EntryTable 
                  transactions={filteredTransactions} 
                  onUpdate={updateTransaction} 
                  onDelete={deleteTransaction} 
                />
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
                  <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                    <div>
                      <h2 className="text-3xl font-black text-slate-900 tracking-tight">Visual Analysis</h2>
                      <p className="text-slate-500 font-medium">Deep dive into your financial flows.</p>
                    </div>
                    <FilterControls activeFilter={filter} onFilterChange={setFilter} />
                  </div>
                  <Analytics transactions={filteredTransactions} layout="full" />
                </div>
              </div>
            )}
          </>
        )}

        {showAI && <AIAssistant transactions={transactions} onClose={() => setShowAI(false)} />}

        <div className="mt-20 border-t border-slate-200 pt-12 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex space-x-4">
            <button onClick={handleExport} className="bg-white text-slate-700 px-6 py-3 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 flex items-center gap-2 transition-all">
              <Download size={18} /> Export Records
            </button>
            <button onClick={handleReset} className="bg-rose-50 text-rose-600 px-6 py-3 rounded-2xl font-bold hover:bg-rose-100 flex items-center gap-2 transition-all">
              <Trash2 size={18} /> Wipe Local Storage
            </button>
          </div>
          <div className="flex items-center text-emerald-600 bg-emerald-50 px-6 py-4 rounded-[1.5rem] border border-emerald-100 font-bold text-sm">
            <ShieldCheck size={20} className="mr-3" /> 
            <span>Private & Encrypted Local-Only Storage Active</span>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-100 py-12 mt-24">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4 opacity-30">
            <div className="h-[1px] w-12 bg-slate-900"></div>
            <p className="text-slate-900 font-black uppercase tracking-[0.3em] text-[10px]">Security Standard 2024</p>
            <div className="h-[1px] w-12 bg-slate-900"></div>
          </div>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">&copy; {new Date().getFullYear()} SmartTrack Enterprise Finance</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
