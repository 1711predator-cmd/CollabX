import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/common/Card';
import { Star, MessageSquare } from 'lucide-react';

export const CreatorReviews: React.FC = () => {
  const { user } = useAuth();
  const { creators } = useApp();

  const creator = creators.find((c) => c.id === user?.id) || creators[0];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Client Reviews & Testimonials</h1>
        <p className="text-xs text-slate-500">Verified feedback submitted by brands after completing collaborations</p>
      </div>

      <div className="flex items-center gap-6 p-6 bg-slate-900 text-white rounded-3xl shadow-lg">
        <div className="text-center border-r border-slate-700 pr-6">
          <span className="text-4xl font-black text-amber-400 block">{creator.rating}</span>
          <div className="flex items-center justify-center gap-0.5 text-amber-400 mt-1">
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
          </div>
          <span className="text-[10px] text-slate-400 block mt-1">{creator.reviewCount} Brand Reviews</span>
        </div>

        <div className="space-y-1 text-xs text-slate-300">
          <h3 className="font-bold text-white text-sm">100% Positive Brand Satisfaction</h3>
          <p>Creators with high ratings receive 3.5x more direct brand collaboration invitations.</p>
        </div>
      </div>

      <div className="space-y-4">
        {creator.reviews.map((rev) => (
          <Card key={rev.id} className="p-5 border-slate-200/90 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={rev.reviewerAvatar} alt={rev.reviewerName} className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{rev.reviewerName}</h4>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>
              </div>

              <div className="flex items-center text-amber-500 font-bold text-xs gap-1">
                <Star className="w-4 h-4 fill-amber-400" /> {rev.rating}.0
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100 italic">
              "{rev.comment}"
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};
