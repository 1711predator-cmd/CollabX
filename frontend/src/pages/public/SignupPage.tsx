import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Layers, ArrowRight, Building2, User, FileText } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const SignupPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') as UserRole) === 'creator' ? 'creator' : 'brand';

  const [role, setRole] = useState<UserRole>(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [category, setCategory] = useState('Tech & Gadgets');
  const [bio, setBio] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    login(role, { name, email, bio, category });
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-md w-full p-8 shadow-xl border-slate-200">
        <div className="text-center space-y-2 mb-6">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#EC4899] to-[#8B5CF6] flex items-center justify-center text-white shadow-md">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent">
              CollabX
            </span>
          </Link>
          <h2 className="text-xl font-bold text-slate-900 pt-2">Create Your Account</h2>
          <p className="text-xs text-slate-500">Join the leading creator collaboration marketplace</p>
        </div>

        {/* Account Role Selection */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          <button
            type="button"
            onClick={() => {
              setRole('brand');
              setSearchParams({ role: 'brand' });
            }}
            className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              role === 'brand'
                ? 'border-[#EC4899] bg-pink-50 text-[#EC4899] shadow-xs'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Sign Up as Brand
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('creator');
              setSearchParams({ role: 'creator' });
            }}
            className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              role === 'creator'
                ? 'border-[#EC4899] bg-pink-50 text-[#EC4899] shadow-xs'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <User className="w-4 h-4" />
            Sign Up as Creator
          </button>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {role === 'brand' ? 'Company / Brand Name' : 'Full Name or Creator Alias'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={role === 'brand' ? 'e.g. Acme Tech Studio' : 'e.g. Aria Chen'}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {role === 'brand' ? 'Industry' : 'Primary Content Niche'}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500 font-medium"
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
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                {role === 'brand' ? 'About Your Brand' : 'Short Bio'}
                <span className="text-slate-400 font-medium"> (optional)</span>
              </label>
              <span className={`text-[10px] font-semibold ${bio.length > 200 ? 'text-rose-500' : 'text-slate-400'}`}>
                {bio.length}/200
              </span>
            </div>
            <div className="rounded-xl border border-pink-100 bg-gradient-to-br from-pink-50/60 to-purple-50/40 p-3 mb-2">
              <p className="text-[10px] text-slate-600 leading-relaxed">
                <span className="font-bold text-[#EC4899]">Tip:</span>{' '}
                {role === 'brand'
                  ? "Lead with what you sell and who you're trying to reach — brands with a clear bio get better creator applications."
                  : 'Open with your niche and a standout number (followers, engagement, views) — brands skim, make the first line count.'}
              </p>
            </div>
            <div className="relative">
              <FileText className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                maxLength={200}
                placeholder={
                  role === 'brand'
                    ? 'e.g. We build smart home gadgets for young professionals — looking for tech creators who can show real use cases in an authentic, review-style tone.'
                    : 'e.g. Fitness creator with 180K+ followers, known for high-energy transformation content and honest product reviews.'
                }
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#EC4899] hover:bg-pink-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            Create {role.toUpperCase()} Account
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-pink-600 hover:underline">
            Log In
          </Link>
        </p>
      </Card>
    </div>
  );
};
