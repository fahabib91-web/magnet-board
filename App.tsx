
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Badge, Position, BadgeSize, Stage } from './types';
import { CATEGORIES, STAGES } from './constants';
import Sidebar from './components/Sidebar';
import MagnetBoard from './components/MagnetBoard';
import BadgeFormModal from './components/BadgeFormModal';
import BadgePreviewModal from './components/BadgePreviewModal';
import StageFilter from './components/StageFilter';
import StageBadgesModal from './components/StageBadgesModal';
import { Download } from 'lucide-react';

const STORAGE_KEY = 'magnet-board-data-v3';

const App: React.FC = () => {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isStageListOpen, setIsStageListOpen] = useState(false);
  const [editingBadge, setEditingBadge] = useState<Badge | null>(null);
  const [previewingBadge, setPreviewingBadge] = useState<Badge | null>(null);
  const [viewingStage, setViewingStage] = useState<Stage | null>(null);
  const [selectedStageIds, setSelectedStageIds] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBadges(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    } else {
      setBadges([
        { id: '1', name: 'BioGen', description: 'Biotechnology research firm focused on genetic therapies.', joiningDate: '2023-01-15', size: 'md', categoryId: 'bio', stageId: 1, position: { x: -200, y: -80 } },
        { id: '2', name: 'Desmos IT', description: 'Cloud infrastructure provider for emerging markets.', joiningDate: '2023-06-20', size: 'lg', categoryId: 'it', stageId: 3, position: { x: 80, y: 80 } },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(badges));
  }, [badges]);

  const handleAddBadge = () => {
    setEditingBadge(null);
    setIsModalOpen(true);
  };

  const handleEditBadge = (badge: Badge) => {
    setEditingBadge(badge);
    setIsPreviewOpen(false);
    setIsStageListOpen(false);
    setPreviewingBadge(null);
    setIsModalOpen(true);
  };

  const handlePreviewBadge = (badge: Badge) => {
    setPreviewingBadge(badge);
    setIsPreviewOpen(true);
  };

  const handleViewStageBadges = (stageId: number) => {
    const stage = STAGES.find(s => s.id === stageId);
    if (stage) {
      setViewingStage(stage);
      setIsStageListOpen(true);
    }
  };

  const handleSaveBadge = (badgeData: Partial<Badge>) => {
    const stageId = badgeData.stageId !== undefined ? badgeData.stageId : (editingBadge?.stageId ?? null);
    let position = badgeData.position || (editingBadge?.position ?? null);
    const size = badgeData.size || (editingBadge?.size ?? 'md');

    if (stageId !== null && position === null) {
      const stage = STAGES.find(s => s.id === stageId);
      if (stage) {
        const angle = Math.random() * Math.PI * 2;
        position = {
          x: stage.snap * Math.cos(angle),
          y: stage.snap * Math.sin(angle)
        };
      }
    } else if (stageId === null) {
      position = null;
    }

    if (editingBadge) {
      setBadges(prev => prev.map(b => b.id === editingBadge.id ? { ...b, ...badgeData, stageId, position, size } : b));
    } else {
      const newBadge: Badge = {
        id: crypto.randomUUID(),
        name: badgeData.name || 'New Badge',
        description: badgeData.description || '',
        joiningDate: badgeData.joiningDate || '',
        exitDate: badgeData.exitDate || '',
        imageUrl: badgeData.imageUrl,
        size: size as BadgeSize,
        categoryId: badgeData.categoryId || CATEGORIES[0].id,
        stageId,
        position,
      };
      setBadges(prev => [...prev, newBadge]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteBadge = (id: string) => {
    setBadges(prev => prev.filter(b => b.id !== id));
    setIsPreviewOpen(false);
  };

  const updateBadgePosition = useCallback((id: string, stageId: number | null, pos: Position | null) => {
    setBadges(prev => prev.map(b => b.id === id ? { ...b, stageId, position: pos } : b));
  }, []);

  const handleToggleStageFilter = useCallback((id: number) => {
    setSelectedStageIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }, []);

  const exportAsPng = () => {
    const svg = document.getElementById('board-svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    canvas.width = 1200;
    canvas.height = 1200;

    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      if (ctx) {
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 100, 100, 1000, 1000);
        const pngUrl = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.href = pngUrl;
        downloadLink.download = "magnet-board.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const filteredBadges = useMemo(() => {
    if (selectedStageIds.length === 0) return badges;
    return badges.filter(b => b.stageId === null || selectedStageIds.includes(b.stageId));
  }, [badges, selectedStageIds]);

  const stageCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    STAGES.forEach(s => counts[s.id] = 0);
    badges.forEach(b => {
      if (b.stageId !== null) {
        counts[b.stageId] = (counts[b.stageId] || 0) + 1;
      }
    });
    return counts;
  }, [badges]);

  const totalBoardBadges = useMemo(() => 
    badges.filter(b => b.stageId !== null).length, 
  [badges]);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Sidebar 
        badges={badges.filter(b => b.stageId === null)} 
        onAdd={handleAddBadge} 
        onEdit={handleEditBadge}
        onDelete={handleDeleteBadge}
        onBadgeClick={handlePreviewBadge}
      />

      <main className="flex-1 relative flex flex-col items-center p-8 overflow-auto">
        <div className="w-full max-w-5xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Magnet Board</h1>
              <p className="text-slate-500 text-sm mt-1">Visualize project progress across TRL stages.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={exportAsPng}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all shadow-sm font-semibold text-sm"
              >
                <Download size={18} />
                Export PNG
              </button>
            </div>
          </div>

          <div className="mb-8">
            <StageFilter 
              selectedIds={selectedStageIds} 
              onToggle={handleToggleStageFilter}
              onClear={() => setSelectedStageIds([])}
              counts={stageCounts}
              totalCount={totalBoardBadges}
            />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center w-full min-h-[650px]">
          <MagnetBoard 
            badges={filteredBadges} 
            onUpdateBadge={updateBadgePosition}
            onBadgeClick={handlePreviewBadge}
            onToggleStageFilter={handleToggleStageFilter}
            onViewStageBadges={handleViewStageBadges}
            selectedStageIds={selectedStageIds}
          />
        </div>

        <div className="mt-8 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 max-w-4xl w-full">
          <div className="flex items-center gap-2 mb-4 justify-center">
            <div className="h-px bg-slate-100 flex-1"></div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Category Legend</h3>
            <div className="h-px bg-slate-100 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3">
            {CATEGORIES.map(cat => (
              <div key={cat.id} className="flex items-center gap-3 group">
                <div className="w-3 h-3 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: cat.color }} />
                <span className="text-xs text-slate-600 font-bold group-hover:text-slate-900 transition-colors">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {isPreviewOpen && previewingBadge && (
        <BadgePreviewModal 
          badge={previewingBadge}
          onClose={() => {
            setIsPreviewOpen(false);
            setPreviewingBadge(null);
          }}
          onEdit={() => handleEditBadge(previewingBadge)}
          onDelete={() => handleDeleteBadge(previewingBadge.id)}
        />
      )}

      {isStageListOpen && viewingStage && (
        <StageBadgesModal 
          stage={viewingStage}
          badges={badges.filter(b => b.stageId === viewingStage.id)}
          onClose={() => {
            setIsStageListOpen(false);
            setViewingStage(null);
          }}
          onBadgeClick={(badge) => {
            setIsStageListOpen(false);
            handlePreviewBadge(badge);
          }}
        />
      )}

      {isModalOpen && (
        <BadgeFormModal 
          badge={editingBadge}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveBadge}
        />
      )}
    </div>
  );
};

export default App;
