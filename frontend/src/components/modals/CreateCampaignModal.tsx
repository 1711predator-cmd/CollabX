import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Plus } from 'lucide-react';

interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({ isOpen, onClose }) => {
  const { createCampaign } = useApp();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Tech & Gadgets');
  const [budget, setBudget] = useState(5000);
  const [minFollowers, setMinFollowers] = useState(10000);
  const [deadline, setDeadline] = useState('2026-09-30');
  const [targetPlatforms, setTargetPlatforms] = useState<('instagram' | 'youtube' | 'linkedin')[]>([
    'instagram',
    'youtube',
  ]);

  const togglePlatform = (p: 'instagram' | 'youtube' | 'linkedin') => {
    setTargetPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    createCampaign({
      brandId: user?.id || 'brand-1',
      brandName: (user as any)?.companyName || 'Indus Tech Innovations',
      brandLogo: (user as any)?.logo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
      title,
      description,
      category,
      budget,
      minFollowers,
      targetPlatforms,
      requirements: [
        { platform: 'instagram', contentType: 'Reels / Posts', quantity: 1 },
      ],
      deadline,
      status: 'active',
    });

    // Reset & close
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Collaboration Campaign">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Campaign Title</label>
          <input
            type="text"
            placeholder="e.g. Summer Product Launch 2026"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500 font-medium"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="Tech & Gadgets">Tech & Gadgets</option>
              <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
              <option value="Fitness & Wellness">Fitness & Wellness</option>
              <option value="Gaming">Gaming</option>
              <option value="Travel">Travel</option>
              <option value="Beauty & Skincare">Beauty & Skincare</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Total Budget (₹)</label>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500 font-semibold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Campaign Description & Goals</label>
          <textarea
            rows={3}
            placeholder="Describe what product you are promoting, campaign expectations, and creator guidelines..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Min Followers Required</label>
            <input
              type="number"
              value={minFollowers}
              onChange={(e) => setMinFollowers(Number(e.target.value))}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Submission Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Target Platforms</label>
          <div className="flex gap-2">
            {(['instagram', 'youtube', 'linkedin'] as const).map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => togglePlatform(plat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border capitalize transition-all ${
                  targetPlatforms.includes(plat)
                    ? 'bg-[#EC4899] text-white border-[#EC4899]'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {plat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 rounded-xl hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#EC4899] hover:bg-pink-600 text-white font-semibold text-xs rounded-xl transition-all shadow-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Publish Campaign
          </button>
        </div>
      </form>
    </Modal>
  );
};
