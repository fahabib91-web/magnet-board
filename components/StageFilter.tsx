
import React from 'react';
import { STAGES } from '../constants';
import { Filter, Check } from 'lucide-react';

interface StageFilterProps {
  selectedIds: number[];
  onToggle: (id: number) => void;
  onClear: () => void;
  counts: Record<number, number>;
  totalCount: number;
}

const StageFilter: React.FC<StageFilterProps> = ({ selectedIds, onToggle, onClear, counts, totalCount }) => {
  return (
    <div className="flex flex-wrap items-center gap-2 bg-white/50 backdrop-blur-sm p-2 rounded-2xl border border-slate-200 w-fit">
      <div className="flex items-center gap-2 px-3 mr-1">
        <Filter size={14} className="text-slate-400" />
        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Filter Stages</span>
      </div>
      
      <button
        onClick={onClear}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
          selectedIds.length === 0
            ? 'bg-slate-800 text-white shadow-md'
            : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
        }`}
      >
        <span>All Stages</span>
        <span className={`px-1.5 py-0.5 rounded-md text-[9px] ${
          selectedIds.length === 0 ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-500'
        }`}>
          {totalCount}
        </span>
      </button>

      {STAGES.map((stage) => {
        const isActive = selectedIds.includes(stage.id);
        const count = counts[stage.id] || 0;
        
        return (
          <button
            key={stage.id}
            onClick={() => onToggle(stage.id)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border ${
              isActive
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {isActive && <Check size={12} strokeWidth={3} />}
            <span className="max-w-[120px] truncate">{stage.name}</span>
            <span className={`px-1.5 py-0.5 rounded-md text-[9px] ${
              isActive ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-500'
            }`}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default StageFilter;
