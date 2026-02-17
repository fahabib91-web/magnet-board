
import React from 'react';
import { Badge, BadgeSize } from '../types';
import { CATEGORIES } from '../constants';
import { Box } from 'lucide-react';

interface BadgeItemProps {
  badge: Badge;
  className?: string;
  draggable?: boolean;
  onDragEnd?: (e: React.DragEvent) => void;
}

const sizeMap: Record<BadgeSize, string> = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-20 h-20',
};

const BadgeItem: React.FC<BadgeItemProps> = ({ badge, className, draggable, onDragEnd }) => {
  const category = CATEGORIES.find(c => c.id === badge.categoryId);
  const color = category?.color || '#cbd5e1';
  
  const actualSizeClass = className || sizeMap[badge.size || 'md'];

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('badgeId', badge.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div 
      className={`relative rounded-full flex items-center justify-center bg-slate-50 border-[3px] shadow-sm select-none overflow-hidden transition-all duration-200 ${actualSizeClass}`}
      style={{ borderColor: color }}
      draggable={draggable}
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
    >
      {badge.imageUrl ? (
        <img 
          src={badge.imageUrl} 
          alt={badge.name} 
          className="w-full h-full object-contain block" 
        />
      ) : (
        <Box 
          size="40%" 
          strokeWidth={1.5} 
          className="text-slate-300" 
        />
      )}
      
      {/* Small indicator dot - positioned slightly inside to account for border */}
      <div 
        className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white translate-x-0.5 translate-y-0.5 z-10"
        style={{ backgroundColor: color }}
      />
    </div>
  );
};

export default BadgeItem;
