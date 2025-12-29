
import React from 'react';
import { Transaction, CATEGORIES } from '../types';
import { Trash2, PlusCircle, MinusCircle, Calendar as CalendarIcon, Tag } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onUpdate: (id: string, updates: Partial<Transaction>) => void;
  onDelete: (id: string) => void;
}

const EntryTable: React.FC<Props> = ({ transactions, onUpdate, onDelete }) => {
  const totals = transactions.reduce((acc, curr) => ({
    income: acc.income + (Number(curr.income) || 0),
    outcome: acc.outcome + (Number(curr.outcome) || 0)
  }), { income: 0, outcome: 0 });

  const handleNumericInput = (id: string, field: 'income' | 'outcome', rawValue: string) => {
    const cleaned = rawValue.replace(/[^0-9.]/g, '');
    let numericValue = cleaned === '' ? 0 : parseFloat(cleaned);
    if (isNaN(numericValue)) numericValue = 0;
    onUpdate(id, { [field]: numericValue });
  };

  return (
    <div className="w-full">
      {/* --- DESKTOP VIEW (Visible on tablets and desktops) --- */}
      <div className="hidden lg:block bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-8 py-7 text-[10px] font-black uppercase tracking-widest opacity-60 w-[180px]">1. Date & Category</th>
                <th className="px-8 py-7 text-[10px] font-black uppercase tracking-widest text-emerald-400 text-right w-[150px]">2. Income ($)</th>
                <th className="px-8 py-7 text-[10px] font-black uppercase tracking-widest text-emerald-500/80">3. Income Description</th>
                <th className="px-8 py-7 text-[10px] font-black uppercase tracking-widest text-rose-400 text-right w-[150px]">4. Outcome ($)</th>
                <th className="px-8 py-7 text-[10px] font-black uppercase tracking-widest text-rose-500/80">5. Outcome Description</th>
                <th className="px-4 py-7 w-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((t) => (
                <tr key={t.id} className="group hover:bg-slate-50/80 transition-all duration-200">
                  <td className="px-8 py-6">
                    <div className="space-y-1.5">
                      <input 
                        type="date" 
                        value={t.date}
                        onChange={(e) => onUpdate(t.id, { date: e.target.value })}
                        className="bg-transparent border-none focus:ring-0 font-bold text-slate-700 text-sm p-0 w-full cursor-pointer hover:text-indigo-600 transition-colors"
                      />
                      <select
                        value={t.category}
                        onChange={(e) => onUpdate(t.id, { category: e.target.value })}
                        className="appearance-none bg-indigo-50/50 border-none text-[10px] font-black uppercase tracking-widest text-indigo-600 px-3 py-1.5 rounded-lg focus:ring-1 focus:ring-indigo-200 cursor-pointer w-full"
                      >
                        {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end bg-emerald-50/30 rounded-2xl px-4 py-3 group-hover:bg-emerald-50 transition-colors">
                      <span className="text-emerald-300 font-bold mr-1">$</span>
                      <input 
                        type="text" 
                        inputMode="decimal"
                        value={t.income === 0 ? '' : t.income}
                        placeholder="0.00"
                        onChange={(e) => handleNumericInput(t.id, 'income', e.target.value)}
                        className="bg-transparent border-none focus:ring-0 font-black text-emerald-600 w-full text-xl text-right placeholder:text-emerald-100"
                      />
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <input 
                      type="text" 
                      placeholder="Source of funds..."
                      value={t.incomeDesc || ''}
                      onChange={(e) => onUpdate(t.id, { incomeDesc: e.target.value })}
                      className="bg-transparent border-none focus:ring-2 focus:ring-emerald-50 rounded-xl font-bold text-slate-700 w-full placeholder:text-slate-200 py-3"
                    />
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end bg-rose-50/30 rounded-2xl px-4 py-3 group-hover:bg-rose-50 transition-colors">
                      <span className="text-rose-300 font-bold mr-1">$</span>
                      <input 
                        type="text" 
                        inputMode="decimal"
                        value={t.outcome === 0 ? '' : t.outcome}
                        placeholder="0.00"
                        onChange={(e) => handleNumericInput(t.id, 'outcome', e.target.value)}
                        className="bg-transparent border-none focus:ring-0 font-black text-rose-600 w-full text-xl text-right placeholder:text-rose-100"
                      />
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <input 
                      type="text" 
                      placeholder="Expense details..."
                      value={t.outcomeDesc || ''}
                      onChange={(e) => onUpdate(t.id, { outcomeDesc: e.target.value })}
                      className="bg-transparent border-none focus:ring-2 focus:ring-rose-50 rounded-xl font-bold text-slate-700 w-full placeholder:text-slate-200 py-3"
                    />
                  </td>
                  <td className="px-4 py-6 text-center">
                    <button 
                      onClick={() => onDelete(t.id)}
                      className="p-3 text-slate-200 hover:text-rose-600 hover:bg-rose-100 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-900 text-white divide-x divide-slate-800">
                <td className="px-8 py-8">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 mb-1">Status</p>
                  <p className="text-base font-bold text-indigo-400">Ledger Totals</p>
                </td>
                <td className="px-8 py-8 text-2xl font-black text-emerald-400 text-right">
                  ${totals.income.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="px-8 py-8 text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Total Credits</td>
                <td className="px-8 py-8 text-2xl font-black text-rose-400 text-right">
                  ${totals.outcome.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="px-8 py-8 text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Total Debits</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* --- MOBILE CARD VIEW (Visible on small screens) --- */}
      <div className="lg:hidden space-y-6">
        {transactions.map((t) => (
          <div key={t.id} className="bg-white rounded-[2rem] shadow-lg border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-2">
            {/* Header: Date & Category */}
            <div className="bg-slate-50 p-5 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="text-indigo-600"><CalendarIcon size={18} /></div>
                <input 
                  type="date" 
                  value={t.date}
                  onChange={(e) => onUpdate(t.id, { date: e.target.value })}
                  className="bg-transparent border-none focus:ring-0 font-bold text-slate-800 text-sm p-0"
                />
              </div>
              <button onClick={() => onDelete(t.id)} className="text-rose-400 hover:text-rose-600 p-1">
                <Trash2 size={18} />
              </button>
            </div>
            
            <div className="p-5 space-y-5">
              {/* Category Picker (Mobile) */}
              <div className="flex items-center space-x-3 bg-slate-50 rounded-xl px-3 py-2">
                <Tag size={14} className="text-slate-400" />
                <select
                  value={t.category}
                  onChange={(e) => onUpdate(t.id, { category: e.target.value })}
                  className="bg-transparent border-none text-[10px] font-black uppercase tracking-widest text-slate-600 focus:ring-0 w-full"
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              {/* Income Section */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 flex items-center gap-1">
                    <PlusCircle size={12} /> Income
                  </span>
                  <div className="flex items-center bg-emerald-50 rounded-xl px-3 py-1">
                    <span className="text-emerald-400 font-bold text-xs mr-1">$</span>
                    <input 
                      type="text" 
                      inputMode="decimal"
                      value={t.income === 0 ? '' : t.income}
                      placeholder="0.00"
                      onChange={(e) => handleNumericInput(t.id, 'income', e.target.value)}
                      className="bg-transparent border-none focus:ring-0 font-black text-emerald-600 w-24 text-right text-lg"
                    />
                  </div>
                </div>
                <input 
                  type="text" 
                  placeholder="Where did this money come from?"
                  value={t.incomeDesc || ''}
                  onChange={(e) => onUpdate(t.id, { incomeDesc: e.target.value })}
                  className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-100 placeholder:text-slate-300"
                />
              </div>

              {/* Outcome Section */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-rose-600 flex items-center gap-1">
                    <MinusCircle size={12} /> Outcome
                  </span>
                  <div className="flex items-center bg-rose-50 rounded-xl px-3 py-1">
                    <span className="text-rose-400 font-bold text-xs mr-1">$</span>
                    <input 
                      type="text" 
                      inputMode="decimal"
                      value={t.outcome === 0 ? '' : t.outcome}
                      placeholder="0.00"
                      onChange={(e) => handleNumericInput(t.id, 'outcome', e.target.value)}
                      className="bg-transparent border-none focus:ring-0 font-black text-rose-600 w-24 text-right text-lg"
                    />
                  </div>
                </div>
                <input 
                  type="text" 
                  placeholder="What did you spend on?"
                  value={t.outcomeDesc || ''}
                  onChange={(e) => onUpdate(t.id, { outcomeDesc: e.target.value })}
                  className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-rose-100 placeholder:text-slate-300"
                />
              </div>
            </div>
          </div>
        ))}
        
        {/* Mobile Totals Footer */}
        <div className="bg-slate-900 rounded-[2rem] p-6 text-white space-y-4 shadow-xl">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Total Income</span>
            <span className="text-xl font-black text-emerald-400">${totals.income.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Total Outcome</span>
            <span className="text-xl font-black text-rose-400">${totals.outcome.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-xs font-black uppercase tracking-[0.2em]">Net Balance</span>
            <span className="text-3xl font-black text-indigo-400">${(totals.income - totals.outcome).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntryTable;
