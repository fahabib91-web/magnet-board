
import React from 'react';
import { Badge, Stage } from '../types';
import { CATEGORIES } from '../constants';
import { X, Layers, ChevronRight } from 'lucide-react';
import BadgeItem from './BadgeItem';

interface StageBadgesModalProps {
  stage: Stage;
  badges: Badge[];
  onClose: () => void;
  onBadgeClick: (badge: Badge) => void;
}

const StageBadgesModal: React.FC<StageBadgesModalProps> = ({ stage, badges, onClose, onBadgeClick }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[55] p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[85vh]">
        <div className="flex justify-between items-center p-8 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl shadow-inner">
              <Layers size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-0.5">Stage Detail</p>
              <h2 className="text-xl font-black text-slate-800 tracking-tight leading-tight">
                {stage.name}
              </h2>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2.5 hover:bg-white bg-slate-100 rounded-full transition-all text-slate-400 hover:text-slate-600 shadow-sm"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-white">
          {badges.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Layers className="text-slate-200" size={32} />
              </div>
              <p className="text-slate-400 text-sm italic font-medium">No projects assigned to this stage yet.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {badges.map((badge) => {
                const category = CATEGORIES.find(c => c.id === badge.categoryId);
                return (
                  <button
                    key={badge.id}
                    onClick={() => onBadgeClick(badge)}
                    className="group flex items-center gap-6 p-4 bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/10 border border-slate-100 hover:border-indigo-100 rounded-3xl transition-all text-left"
                  >
                    <BadgeItem badge={badge} className="w-14 h-14 shadow-sm group-hover:scale-105 transition-transform" />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-bold text-slate-800 truncate">{badge.name}</h3>
                        <span 
                          className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider text-white shrink-0"
                          style={{ backgroundColor: category?.color }}
                        >
                          {category?.name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 font-medium italic">
                        {badge.description || "No description provided."}
                      </p>
                    </div>

                    <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-300 group-hover:text-indigo-600 group-hover:border-indigo-200 transition-all">
                      <ChevronRight size={18} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {badges.length} {badges.length === 1 ? 'Project' : 'Projects'} in this stage
          </p>
        </div>
      </div>
    </div>
  );
};

export default StageBadgesModal;
