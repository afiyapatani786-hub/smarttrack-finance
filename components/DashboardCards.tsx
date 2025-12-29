
import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, CircleDollarSign, Landmark } from 'lucide-react';

interface Props {
  income: number;
  outcome: number;
  totalBalance: number;
}

const DashboardCards: React.FC<Props> = ({ income, outcome, totalBalance }) => {
  const [displayIncome, setDisplayIncome] = useState(0);
  const [displayOutcome, setDisplayOutcome] = useState(0);
  const [displayBalance, setDisplayBalance] = useState(0);

  useEffect(() => {
    const animate = (start: number, end: number, setter: React.Dispatch<React.SetStateAction<number>>) => {
      let current = start;
      const step = (end - start) / 15;
      const timer = setInterval(() => {
        current += step;
        if ((step > 0 && current >= end) || (step < 0 && current <= end)) {
          setter(end);
          clearInterval(timer);
        } else {
          setter(current);
        }
      }, 10);
    };
    animate(displayIncome, income, setDisplayIncome);
    animate(displayOutcome, outcome, setDisplayOutcome);
    animate(displayBalance, totalBalance, setDisplayBalance);
  }, [income, outcome, totalBalance]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
      {/* Period Income Card */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-xl hover:shadow-emerald-50 transition-all duration-300">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <TrendingUp size={120} className="text-emerald-600" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-600">
              <TrendingUp size={24} />
            </div>
            <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">Period Income</span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-4xl font-extrabold text-slate-900">$</span>
            <span className="text-5xl font-extrabold text-slate-900 tracking-tighter">
              {displayIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <p className="text-emerald-600 text-xs font-bold mt-4 uppercase tracking-widest">Added this period</p>
        </div>
      </div>

      {/* Period Outcome Card */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-xl hover:shadow-rose-50 transition-all duration-300">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <TrendingDown size={120} className="text-rose-600" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-rose-100 p-2.5 rounded-xl text-rose-600">
              <TrendingDown size={24} />
            </div>
            <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">Period Expenses</span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-4xl font-extrabold text-slate-900">$</span>
            <span className="text-5xl font-extrabold text-slate-900 tracking-tighter">
              {displayOutcome.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <p className="text-rose-600 text-xs font-bold mt-4 uppercase tracking-widest">Spent this period</p>
        </div>
      </div>

      {/* Wallet Balance Card (ALL TIME) */}
      <div className="bg-slate-900 p-8 rounded-3xl shadow-2xl relative overflow-hidden group hover:translate-y-[-4px] transition-all duration-300">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Landmark size={120} className="text-white" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-indigo-500 p-2.5 rounded-xl text-white">
              <CircleDollarSign size={24} />
            </div>
            <span className="text-slate-400 font-bold uppercase tracking-wider text-xs">Final Wallet Balance</span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-4xl font-extrabold text-white">$</span>
            <span className={`text-5xl font-extrabold tracking-tighter ${displayBalance >= 0 ? 'text-white' : 'text-rose-400'}`}>
              {displayBalance.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="mt-4 flex items-center text-indigo-300 text-sm font-bold">
            <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">Total History Combined</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;
