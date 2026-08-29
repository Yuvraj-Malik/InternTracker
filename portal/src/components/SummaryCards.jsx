import React from 'react';
import { Layers, Clock, CheckCircle2, Calendar, Award, XCircle } from 'lucide-react';

export default function SummaryCards({ stats, onFilterByStatus, activeStatus = 'All' }) {
  const cards = [
    {
      id: 'All',
      title: 'Total Applications',
      count: stats?.total || 0,
      icon: Layers,
      color: 'from-slate-800 to-slate-900',
      accentColor: 'bg-slate-900',
      badgeBg: 'bg-slate-100 text-slate-700',
    },
    {
      id: 'Applied',
      title: 'Applied',
      count: stats?.applied || 0,
      icon: Clock,
      color: 'from-blue-600 to-indigo-600',
      accentColor: 'bg-blue-500',
      badgeBg: 'bg-blue-50 text-blue-700',
    },
    {
      id: 'Shortlisted',
      title: 'Shortlisted',
      count: stats?.shortlisted || 0,
      icon: CheckCircle2,
      color: 'from-amber-500 to-orange-500',
      accentColor: 'bg-amber-500',
      badgeBg: 'bg-amber-50 text-amber-700',
    },
    {
      id: 'Interview',
      title: 'Interviews',
      count: stats?.interview || 0,
      icon: Calendar,
      color: 'from-purple-600 to-violet-600',
      accentColor: 'bg-purple-500',
      badgeBg: 'bg-purple-50 text-purple-700',
    },
    {
      id: 'Selected',
      title: 'Selected',
      count: stats?.selected || 0,
      icon: Award,
      color: 'from-emerald-500 to-teal-600',
      accentColor: 'bg-emerald-500',
      badgeBg: 'bg-emerald-50 text-emerald-700',
    },
    {
      id: 'Rejected',
      title: 'Rejected',
      count: stats?.rejected || 0,
      icon: XCircle,
      color: 'from-rose-500 to-red-600',
      accentColor: 'bg-rose-500',
      badgeBg: 'bg-rose-50 text-rose-700',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        const isSelected = activeStatus === card.id;
        const total = stats?.total || 1;
        const percentage = card.id === 'All' ? 100 : Math.round((card.count / total) * 100) || 0;

        return (
          <button
            key={card.id}
            onClick={() => onFilterByStatus && onFilterByStatus(card.id)}
            className={`text-left p-4 rounded-2xl bg-white border transition-all duration-200 cursor-pointer relative overflow-hidden group hover:-translate-y-0.5 hover:shadow-md ${
              isSelected
                ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm'
                : 'border-slate-200/80 hover:border-slate-300'
            }`}
          >
            {/* Top Accent Line */}
            <div className={`absolute top-0 left-0 right-0 h-1 ${card.accentColor}`} />

            {/* Top Row: Icon & Percentage Pill */}
            <div className="flex items-center justify-between mb-3 pt-1">
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${card.color} flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform duration-200`}
              >
                <Icon size={18} />
              </div>
              {card.id !== 'All' && (
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${card.badgeBg}`}>
                  {percentage}%
                </span>
              )}
            </div>

            {/* Middle: Count */}
            <div className="text-2xl font-black text-slate-900 tracking-tight mb-0.5">
              {card.count}
            </div>

            {/* Bottom: Title */}
            <div className="text-xs font-semibold text-slate-500 truncate">
              {card.title}
            </div>
          </button>
        );
      })}
    </div>
  );
}
