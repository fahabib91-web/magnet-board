
import React, { useState, useRef } from 'react';
import { Badge, BadgeSize } from '../types';
import { CATEGORIES, STAGES } from '../constants';
import { X, Upload, Image as ImageIcon, Calendar, AlignLeft } from 'lucide-react';

interface BadgeFormModalProps {
  badge: Badge | null;
  onClose: () => void;
  onSave: (data: Partial<Badge>) => void;
}

const BadgeFormModal: React.FC<BadgeFormModalProps> = ({ badge, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: badge?.name || '',
    description: badge?.description || '',
    joiningDate: badge?.joiningDate || '',
    exitDate: badge?.exitDate || '',
    categoryId: badge?.categoryId || CATEGORIES[0].id,
    stageId: badge?.stageId ?? null as number | null,
    imageUrl: badge?.imageUrl || '',
    size: badge?.size || 'md' as BadgeSize,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const sizes: { value: BadgeSize; label: string }[] = [
    { value: 'sm', label: 'Small' },
    { value: 'md', label: 'Medium' },
    { value: 'lg', label: 'Large' },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800">
            {badge ? 'Edit Badge' : 'Add New Badge'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[75vh]">
          {/* Badge Preview / Image Upload */}
          <div className="flex flex-col items-center gap-4">
            <div 
              className={`relative rounded-full border-4 border-dashed flex items-center justify-center cursor-pointer overflow-hidden transition-all group ${
                formData.size === 'sm' ? 'w-24 h-24' : formData.size === 'md' ? 'w-32 h-32' : 'w-40 h-40'
              } ${formData.imageUrl ? 'border-indigo-500' : 'border-slate-200 hover:border-indigo-400'}`}
              onClick={() => fileInputRef.current?.click()}
              style={{ borderColor: formData.imageUrl ? 'transparent' : undefined }}
            >
              {formData.imageUrl ? (
                <img src={formData.imageUrl} className="w-full h-full object-contain" alt="Preview" />
              ) : (
                <div className="flex flex-col items-center text-slate-400 group-hover:text-indigo-500">
                  <ImageIcon size={32} strokeWidth={1.5} />
                  <span className="text-[10px] font-bold uppercase tracking-wider mt-1 text-center">Upload Logo or Image</span>
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Upload size={24} className="text-white" />
              </div>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageChange} 
            />
            {formData.imageUrl && (
              <button 
                type="button" 
                onClick={() => setFormData(p => ({ ...p, imageUrl: '' }))}
                className="text-xs font-bold text-red-500 hover:text-red-700"
              >
                Remove Image
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Project Name</label>
            <input 
              required
              type="text"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-medium"
              placeholder="e.g. BioGen Solutions"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <AlignLeft size={12} /> Description
            </label>
            <textarea 
              rows={3}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-medium resize-none"
              placeholder="Brief project overview..."
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Calendar size={12} /> Join Date
              </label>
              <input 
                type="date"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-medium"
                value={formData.joiningDate}
                onChange={e => setFormData(prev => ({ ...prev, joiningDate: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Calendar size={12} /> Exit Date
              </label>
              <input 
                type="date"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-medium"
                value={formData.exitDate}
                onChange={e => setFormData(prev => ({ ...prev, exitDate: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Badge Size</label>
            <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
              {sizes.map(s => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, size: s.value }))}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    formData.size === s.value 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Category</label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, categoryId: cat.id }))}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-[11px] font-bold border-2 transition-all ${
                    formData.categoryId === cat.id 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                      : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
                  }`}
                >
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="truncate">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Board Placement</label>
            <select
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm font-medium"
              value={formData.stageId || ''}
              onChange={e => setFormData(prev => ({ ...prev, stageId: e.target.value === '' ? null : parseInt(e.target.value) }))}
            >
              <option value="">Keep in Library</option>
              {STAGES.map(stage => (
                <option key={stage.id} value={stage.id}>Stage {stage.id}: {stage.name}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-4 pt-4 pb-2">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 px-6 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
            >
              {badge ? 'Update Badge' : 'Create Badge'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BadgeFormModal;
