
import React from 'react';
import { TimeFilter } from '../types';

interface Props {
  activeFilter: TimeFilter;
  onFilterChange: (filter: TimeFilter) => void;
  compact?: boolean;
}

const FilterControls: React.FC<Props> = ({ activeFilter, onFilterChange, compact = false }) => {
  const filters = Object.values(TimeFilter);

  return (
    <div className={`flex flex-wrap items-center gap-3 ${compact ? '' : 'mb-6'}`}>
      {!compact && <span className="text-slate-400 font-bold text-sm uppercase tracking-widest mr-2">Time Period:</span>}
      <div className={`flex bg-slate-100 p-1 rounded-2xl ${compact ? 'scale-90 origin-right' : ''}`}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-4 md:px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
              activeFilter === f 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterControls;
