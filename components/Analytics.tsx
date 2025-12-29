
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
  layout?: 'dashboard' | 'full';
}

const COLORS = ['#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6', '#06b6d4'];

const Analytics: React.FC<Props> = ({ transactions, layout = 'dashboard' }) => {
  // Group by date for bar chart
  const barData = transactions.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.date === curr.date);
    if (existing) {
      existing.income += curr.income;
      existing.outcome += curr.outcome;
    } else {
      acc.push({ date: curr.date, income: curr.income, outcome: curr.outcome });
    }
    return acc;
  }, []).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Group by "type" for pie chart (basic categorization)
  const pieData = [
    { name: 'Income', value: transactions.reduce((sum, t) => sum + t.income, 0) },
    { name: 'Outcome', value: transactions.reduce((sum, t) => sum + t.outcome, 0) },
  ].filter(d => d.value > 0);

  if (transactions.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400 italic">
        Need data to generate insights...
      </div>
    );
  }

  return (
    <div className={`${layout === 'full' ? 'grid grid-cols-1 md:grid-cols-2 gap-12' : 'space-y-8'}`}>
      <div className="h-64 w-full">
        <p className="text-sm font-bold text-slate-500 mb-4 uppercase tracking-widest">Income vs Outcome Flow</p>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
            <Tooltip 
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="outcome" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="h-64 w-full">
        <p className="text-sm font-bold text-slate-500 mb-4 uppercase tracking-widest">Money Distribution</p>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;
