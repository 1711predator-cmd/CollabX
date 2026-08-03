import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/common/Card';
import { Building2, Globe, Save, Upload, MapPin } from 'lucide-react';

export const CompanyProfile: React.FC = () => {
  const { user, updateUserProfile } = useAuth();
  const { addToast } = useApp();

  const brand = user as any;

  const [companyName, setCompanyName] = useState(brand?.companyName || 'TechFlow Innovations');
  const [industry, setIndustry] = useState(brand?.industry || 'Consumer Electronics & Software');
  const [website, setWebsite] = useState(brand?.website || 'https://techflow.io');
  const [country, setCountry] = useState(brand?.country || 'United States');
  const [description, setDescription] = useState(
    brand?.description || 'Creating next-generation productivity hardware and smart desktop accessories.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      companyName,
      industry,
      website,
      country,
      description,
    });
    addToast('success', 'Company Profile Updated!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Company Profile</h1>
        <p className="text-xs text-slate-500">Public brand details displayed to creators during invitation outreach</p>
      </div>

      <Card className="p-6 md:p-8 border-slate-200/90 shadow-md">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Logo upload row */}
          <div className="flex items-center gap-5 pb-5 border-b border-slate-100">
            <img
              src={brand?.logo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200'}
              alt="Company Logo"
              className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
            />
            <div>
              <button
                type="button"
                onClick={() => addToast('info', 'Logo upload dialog opened')}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" /> Upload Brand Logo
              </button>
              <span className="text-[10px] text-slate-400 block mt-1">Recommended 400x400 PNG or SVG</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-medium"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Website URL</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Country Headquarters</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-medium"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">Company Description & Mission</label>
              <span className={`text-[10px] font-semibold ${description.length > 260 ? 'text-rose-500' : 'text-slate-400'}`}>
                {description.length}/260
              </span>
            </div>
            <div className="rounded-xl border border-pink-100 bg-gradient-to-br from-pink-50/60 to-purple-50/40 p-3 mb-2">
              <p className="text-[10px] text-slate-600 leading-relaxed">
                <span className="font-bold text-[#EC4899]">Tip:</span> Creators check this before accepting an invite —
                cover what you sell, who your audience is, and the kind of content or tone you're looking for.
              </p>
            </div>
            <textarea
              rows={4}
              maxLength={260}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. TechFlow Innovations builds smart desktop accessories for remote workers and creators. We're looking for tech and productivity creators who can showcase real desk-setup use cases with authentic, review-style content."
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
            />
          </div>

          <div className="flex justify-end pt-3 border-t border-slate-100">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#EC4899] hover:bg-pink-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Company Profile
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};
