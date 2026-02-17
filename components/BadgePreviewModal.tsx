
import React from 'react';
import { Badge } from '../types';
import { CATEGORIES, STAGES } from '../constants';
import { X, Calendar, Edit3, Trash2, Box, ExternalLink } from 'lucide-react';

interface BadgePreviewModalProps {
  badge: Badge;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const BadgePreviewModal: React.FC<BadgePreviewModalProps> = ({ badge, onClose, onEdit, onDelete }) => {
  const category = CATEGORIES.find(c => c.id === badge.categoryId);
  const stage = STAGES.find(s => s.id === badge.stageId);

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header with Background Color from Category */}
        <div 
          className="h-32 relative flex items-end justify-center"
          style={{ backgroundColor: `${category?.color}20` }}
        >
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-2 bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-colors text-slate-600 shadow-sm"
          >
            <X size={20} />
          </button>
          
          <div className="w-24 h-24 rounded-3xl bg-white shadow-xl border-4 border-white translate-y-12 flex items-center justify-center overflow-hidden">
            {badge.imageUrl ? (
              <img src={badge.imageUrl} alt={badge.name} className="w-full h-full object-contain" />
            ) : (
              <Box size={40} className="text-slate-200" />
            )}
          </div>
        </div>

        <div className="pt-16 px-8 pb-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{badge.name}</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <span 
              className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-sm"
              style={{ backgroundColor: category?.color }}
            >
              {category?.name}
            </span>
            {stage && (
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 border border-slate-200">
                Stage {stage.id}: {stage.name}
              </span>
            )}
          </div>

          <div className="w-full space-y-6">
            {badge.description && (
              <div className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-5 rounded-3xl text-left border border-slate-100">
                <p>{badge.description}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-left">
              {badge.joiningDate && (
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Calendar size={12} /> Joined
                  </p>
                  <p className="text-sm font-bold text-slate-700">{new Date(badge.joiningDate).toLocaleDateString()}</p>
                </div>
              )}
              {badge.exitDate && (
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Calendar size={12} /> Exit
                  </p>
                  <p className="text-sm font-bold text-slate-700">{new Date(badge.exitDate).toLocaleDateString()}</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full mt-10">
            <button 
              onClick={onEdit}
              className="flex items-center justify-center gap-2 py-3 px-6 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              <Edit3 size={18} />
              Edit Project
            </button>
            <button 
              onClick={onDelete}
              className="flex items-center justify-center gap-2 py-3 px-6 bg-slate-100 text-red-600 rounded-2xl font-bold hover:bg-red-50 hover:text-red-700 transition-all"
            >
              <Trash2 size={18} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BadgePreviewModal;
