import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { CreateCampaignModal } from '../../components/modals/CreateCampaignModal';
import { Megaphone, Plus, Search, Calendar, Users, IndianRupee, ChevronRight } from 'lucide-react';

export const BrandCampaigns: React.FC = () => {
  const { campaigns, updateCampaignStatus } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filtered = campaigns.filter((c) =>
    filterStatus === 'all' ? true : c.status === filterStatus
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Campaign Briefs</h1>
          <p className="text-xs text-slate-500">Create, publish, and manage influencer promotional briefs</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-2.5 bg-[#EC4899] hover:bg-pink-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create New Campaign
        </button>
      </div>

      {/* Status Filter */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-semibold">
        {['all', 'active', 'draft', 'completed'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-xl capitalize transition-all ${
              filterStatus === st
                ? 'bg-[#EC4899] text-white font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Campaigns list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((camp) => (
          <Card key={camp.id} hoverable className="p-6 border-slate-200/90 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge variant={camp.status === 'active' ? 'emerald' : 'slate'}>
                    {camp.status}
                  </Badge>
                  <h3 className="text-base font-bold text-slate-900 mt-2">{camp.title}</h3>
                </div>
                <span className="text-lg font-black text-slate-900">₹{camp.budget.toLocaleString('en-IN')}</span>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{camp.description}</p>

              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>Min {(camp.minFollowers / 1000).toFixed(0)}K Reach</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Deadline: {camp.deadline}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">{camp.applicantsCount} applicants</span>
              <Link
                to={`/brand/campaigns/${camp.id}`}
                className="font-bold text-[#EC4899] hover:underline flex items-center gap-1"
              >
                View Brief Details <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Card>
        ))}
      </div>

      <CreateCampaignModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
    </div>
  );
};
