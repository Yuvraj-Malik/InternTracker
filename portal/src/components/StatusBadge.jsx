import React from 'react';
import { CheckCircle2, Clock, Calendar, Award, XCircle, ChevronDown } from 'lucide-react';

export const STATUS_CONFIG = {
  Applied: {
    label: 'Applied',
    bgColor: 'bg-blue-50/90 text-blue-700 border-blue-200/90 hover:bg-blue-100/90',
    dotColor: 'bg-blue-500',
    icon: Clock,
  },
  Shortlisted: {
    label: 'Shortlisted',
    bgColor: 'bg-amber-50/90 text-amber-700 border-amber-200/90 hover:bg-amber-100/90',
    dotColor: 'bg-amber-500',
    icon: CheckCircle2,
  },
  Interview: {
    label: 'Interview',
    bgColor: 'bg-purple-50/90 text-purple-700 border-purple-200/90 hover:bg-purple-100/90',
    dotColor: 'bg-purple-500',
    icon: Calendar,
  },
  Selected: {
    label: 'Selected',
    bgColor: 'bg-emerald-50/90 text-emerald-700 border-emerald-200/90 hover:bg-emerald-100/90',
    dotColor: 'bg-emerald-500',
    icon: Award,
  },
  Rejected: {
    label: 'Rejected',
    bgColor: 'bg-rose-50/90 text-rose-700 border-rose-200/90 hover:bg-rose-100/90',
    dotColor: 'bg-rose-500',
    icon: XCircle,
  },
};

export const STATUS_OPTIONS = ['Applied', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];

export default function StatusBadge({ status, onStatusChange, editable = false }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Applied;
  const Icon = config.icon;

  if (!editable || !onStatusChange) {
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${config.bgColor} transition-colors duration-150`}>
        <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`} />
        <Icon size={12} />
        {config.label}
      </span>
    );
  }

  return (
    <div className="relative inline-block">
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className={`appearance-none cursor-pointer inline-flex items-center gap-1.5 pl-3 pr-7 py-1 rounded-full text-xs font-bold border ${config.bgColor} focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 transition-all duration-150 shadow-2xs`}
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt} value={opt} className="bg-white text-slate-800 py-1 font-semibold">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-current opacity-70" />
    </div>
  );
}
