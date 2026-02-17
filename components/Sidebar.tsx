
import React, { useState } from 'react';
import { Badge } from '../types';
import { CATEGORIES } from '../constants';
import { Search, Plus, Edit2, Trash2, Eye } from 'lucide-react';
import BadgeItem from './BadgeItem';

interface SidebarProps {
  badges: Badge[];
  onAdd: () => void;
  onEdit: (badge: Badge) => void;
  onDelete: (id: string) => void;
  onBadgeClick: (badge: Badge) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ badges, onAdd, onEdit, onDelete, onBadgeClick }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBadges = badges.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="w-80 bg-white border-r border-slate-200 flex flex-col h-full shadow-lg z-20">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">Badge Library</h2>
          <button 
            onClick={onAdd}
            className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all hover:scale-105 shadow-md shadow-indigo-200"
          >
            <Plus size={20} />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Search badges..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {filteredBadges.length === 0 ? (
          <div className="text-center py-12 px-4">
            <p className="text-slate-400 text-sm italic">No badges found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredBadges.map(badge => (
              <div 
                key={badge.id} 
                className="group relative flex flex-col items-center bg-slate-50 p-4 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer"
                onClick={() => onBadgeClick(badge)}
              >
                <BadgeItem 
                  badge={badge} 
                  draggable={true}
                  className="w-16 h-16"
                />
                <span className="mt-2 text-xs font-semibold text-slate-600 truncate w-full text-center">
                  {badge.name}
                </span>
                
                <div className="absolute top-1 right-1 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onBadgeClick(badge); }}
                    className="p-1 bg-white shadow-sm border border-slate-200 rounded text-slate-600 hover:bg-slate-50"
                  >
                    <Eye size={12} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onEdit(badge); }}
                    className="p-1 bg-white shadow-sm border border-slate-200 rounded text-indigo-600 hover:bg-indigo-50"
                  >
                    <Edit2 size={12} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(badge.id); }}
                    className="p-1 bg-white shadow-sm border border-slate-200 rounded text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest text-center">
          Drag badges to board
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
