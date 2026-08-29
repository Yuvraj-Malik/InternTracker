import React from 'react';
import { ExternalLink, Calendar, MapPin, FileText, Edit2, Trash2, Eye } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ApplicationCard({
  app,
  onStatusChange,
  onViewDetails,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group relative overflow-hidden">
      
      <div>
        {/* Top Header: Company Avatar & Basic Info */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-violet-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-indigo-500/20 shrink-0 group-hover:scale-105 transition-transform">
              {app.company.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">
                  {app.company}
                </h3>
                {app.link && (
                  <a
                    href={app.link.startsWith('http') ? app.link : `https://${app.link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-indigo-600 transition-colors p-0.5"
                    title="Open Link"
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
              <p className="text-xs font-semibold text-slate-600 mt-0.5">{app.role}</p>
            </div>
          </div>
        </div>

        {/* Status Dropdown / Badge */}
        <div className="mb-4">
          <StatusBadge
            status={app.status}
            editable={true}
            onStatusChange={(newStatus) => onStatusChange(app.id, newStatus)}
          />
        </div>

        {/* Detailed Info Card Box */}
        <div className="space-y-2 text-xs text-slate-600 mb-4 bg-slate-50/80 p-3.5 rounded-xl border border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar size={13} className="text-slate-400 shrink-0" />
            <span className="font-medium text-slate-700">Applied: {app.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={13} className="text-slate-400 shrink-0" />
            <span className="truncate font-medium text-slate-700">{app.location || 'Location not specified'}</span>
          </div>
          {app.notes && (
            <div className="flex items-start gap-2 pt-2 border-t border-slate-200/60 mt-2">
              <FileText size={13} className="text-slate-400 shrink-0 mt-0.5" />
              <p className="line-clamp-2 text-slate-500 italic text-[11px] leading-relaxed">{app.notes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <button
          onClick={() => onViewDetails(app)}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 transition-colors"
        >
          <Eye size={14} /> Full Details
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(app)}
            className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            title="Edit Application"
          >
            <Edit2 size={15} />
          </button>
          <button
            onClick={() => onDelete(app)}
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
            title="Delete Application"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
