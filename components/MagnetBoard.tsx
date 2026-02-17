
import React, { useRef, useState } from 'react';
import { Badge, Position } from '../types';
import { STAGES, BOARD_SIZE, BOARD_CENTER } from '../constants';
import BadgeItem from './BadgeItem';

interface MagnetBoardProps {
  badges: Badge[];
  onUpdateBadge: (id: string, stageId: number | null, pos: Position | null) => void;
  onBadgeClick: (badge: Badge) => void;
  onToggleStageFilter: (stageId: number) => void;
  onViewStageBadges?: (stageId: number) => void;
  selectedStageIds: number[];
}

const sizePx = {
  sm: 40,
  md: 56,
  lg: 80,
};

const MagnetBoard: React.FC<MagnetBoardProps> = ({ 
  badges, 
  onUpdateBadge, 
  onBadgeClick, 
  onToggleStageFilter, 
  onViewStageBadges,
  selectedStageIds 
}) => {
  const boardRef = useRef<SVGSVGElement>(null);
  const [hoveredStageId, setHoveredStageId] = useState<number | null>(null);

  const getStageAtDistance = (distance: number) => {
    return STAGES.find(s => distance <= s.outer && distance > s.inner);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!boardRef.current) return;

    const badgeId = e.dataTransfer.getData('badgeId');
    if (!badgeId) return;

    const boardRect = boardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - boardRect.left;
    const mouseY = e.clientY - boardRect.top;

    const relX = mouseX - BOARD_CENTER;
    const relY = mouseY - BOARD_CENTER;
    const distance = Math.sqrt(relX * relX + relY * relY);
    const angle = Math.atan2(relY, relX);

    const stage = getStageAtDistance(distance);

    if (stage) {
      const snappedX = stage.snap * Math.cos(angle);
      const snappedY = stage.snap * Math.sin(angle);
      onUpdateBadge(badgeId, stage.id, { x: snappedX, y: snappedY });
    } else if (distance > BOARD_CENTER) {
      onUpdateBadge(badgeId, null, null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const activeBadges = badges.filter(b => b.stageId !== null);

  return (
    <div className="relative bg-white rounded-full custom-shadow p-2 select-none">
      <svg 
        id="board-svg"
        ref={boardRef}
        width={BOARD_SIZE} 
        height={BOARD_SIZE} 
        viewBox={`0 0 ${BOARD_SIZE} ${BOARD_SIZE}`}
        className="overflow-visible"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="0" dy="2" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.1" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {STAGES.map((stage) => {
            const r = stage.snap;
            return (
              <path
                key={`path-def-${stage.id}`}
                id={`stage-path-${stage.id}`}
                d={`M ${BOARD_CENTER - r},${BOARD_CENTER} A ${r},${r} 0 0,1 ${BOARD_CENTER + r},${BOARD_CENTER}`}
                fill="none"
              />
            );
          })}
        </defs>

        {/* Stage Regions (Clickable & Hoverable Backgrounds) */}
        {STAGES.map((stage) => {
          const isSelected = selectedStageIds.includes(stage.id);
          const isHovered = hoveredStageId === stage.id;
          
          return (
            <circle
              key={`hitbox-${stage.id}`}
              cx={BOARD_CENTER}
              cy={BOARD_CENTER}
              r={stage.snap}
              fill="none"
              stroke={
                isHovered 
                  ? 'rgba(79, 70, 229, 0.15)' // Indigo-600 at 15% opacity
                  : isSelected 
                    ? 'rgba(79, 70, 229, 0.05)' // Indigo-600 at 5% opacity
                    : 'transparent'
              }
              strokeWidth={stage.outer - stage.inner}
              className="transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHoveredStageId(stage.id)}
              onMouseLeave={() => setHoveredStageId(null)}
              onClick={() => {
                if (onViewStageBadges) {
                    onViewStageBadges(stage.id);
                } else {
                    onToggleStageFilter(stage.id);
                }
              }}
            />
          );
        })}

        <circle cx={BOARD_CENTER} cy={BOARD_CENTER} r={4} fill="#000000" />

        {STAGES.map((stage) => {
          const isSelected = selectedStageIds.includes(stage.id);
          const isFilteringOther = selectedStageIds.length > 0 && !isSelected;

          return (
            <g key={stage.id} className="pointer-events-none transition-opacity duration-300" style={{ opacity: isFilteringOther ? 0.3 : 1 }}>
              <circle
                cx={BOARD_CENTER}
                cy={BOARD_CENTER}
                r={stage.outer}
                fill="none"
                stroke={isSelected ? "#4f46e5" : "#000000"}
                strokeWidth={isSelected ? 3 : 2}
                className="transition-all duration-300"
              />
              <text
                dy={-8}
                className={`text-[10px] font-black select-none uppercase tracking-widest transition-all duration-300 ${
                  isSelected ? "fill-indigo-600" : "fill-black"
                }`}
              >
                <textPath 
                  xlinkHref={`#stage-path-${stage.id}`} 
                  startOffset="50%" 
                  textAnchor="middle"
                >
                  {stage.name}
                </textPath>
              </text>
            </g>
          );
        })}

        {activeBadges.map(badge => {
          const dim = sizePx[badge.size || 'md'];
          const padding = 20;
          const totalSize = dim + padding;
          const offset = totalSize / 2;
          
          return (
            <g 
              key={badge.id}
              transform={`translate(${BOARD_CENTER + (badge.position?.x || 0)}, ${BOARD_CENTER + (badge.position?.y || 0)})`}
            >
              <foreignObject x={-offset} y={-offset} width={totalSize} height={totalSize} className="overflow-visible">
                <div 
                  className="cursor-pointer h-full w-full flex items-center justify-center group"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('badgeId', badge.id);
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onBadgeClick(badge);
                  }}
                >
                  <BadgeItem 
                    badge={badge} 
                    className={`${badge.size === 'sm' ? 'w-10 h-10' : badge.size === 'lg' ? 'w-20 h-20' : 'w-14 h-14'} transform transition-all group-hover:scale-110 active:scale-95 group-hover:shadow-lg`}
                  />
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default MagnetBoard;
