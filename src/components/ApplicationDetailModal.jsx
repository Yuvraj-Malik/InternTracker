import React, { useState } from 'react';
import { X, Building2, Briefcase, Calendar, MapPin, ExternalLink, FileText, Edit2, Copy, Check } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ApplicationDetailModal({ app, onClose, onEdit, onStatusChange }) {
  const [copied, setCopied] = useState(false);
  if (!app) return null;

  const copyLink = () => {
    if (!app.link) return;
    navigator.clipboard.writeText(app.link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl max-w-lg w-full overflow-hidden scale-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <X size={18} />
          </button>
          
          <div className="flex items-center gap-3.5 pr-8">
            <span className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-600 text-white font-black text-lg flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0">
              {app.company.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <h2 className="text-xl font-black tracking-tight">{app.company}</h2>
              <p className="text-indigo-200 text-xs font-semibold mt-0.5">{app.role}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Application Status</span>
            <StatusBadge
              status={app.status}
              editable={true}
              onStatusChange={(newStatus) => onStatusChange(app.id, newStatus)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-3 bg-slate-50/80 p-3 rounded-xl border border-slate-100">
              <Calendar className="w-4 h-4 text-indigo-600 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Applied Date</p>
                <p className="font-bold text-slate-800 mt-0.5">{app.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-50/80 p-3 rounded-xl border border-slate-100">
              <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Location</p>
                <p className="font-bold text-slate-800 mt-0.5 truncate max-w-[130px]">{app.location || 'N/A'}</p>
              </div>
            </div>
          </div>

          {app.link && (
            <div className="pt-1">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Application Link</p>
                <button
                  onClick={copyLink}
                  className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800"
                >
                  {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <a
                href={app.link.startsWith('http') ? app.link : `https://${app.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs font-bold text-indigo-700 hover:bg-indigo-100/70 transition-colors break-all group"
              >
                <span className="truncate pr-2">{app.link}</span>
                <ExternalLink size={14} className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          )}

          <div className="pt-1">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <FileText size={14} className="text-indigo-600" />
              Notes & Information
            </p>
            <div className="bg-slate-50/90 p-4 rounded-2xl border border-slate-100 text-slate-700 text-xs leading-relaxed min-h-[90px]">
              {app.notes ? (
                <p className="whitespace-pre-wrap font-medium">{app.notes}</p>
              ) : (
                <p className="text-slate-400 italic">No preparation or interview notes recorded for this application.</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50/90 px-6 py-4 flex items-center justify-between border-t border-slate-100">
          <button
            onClick={() => {
              onClose();
              onEdit(app);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-50 text-amber-800 hover:bg-amber-100 font-bold text-xs border border-amber-200/80 transition-colors"
          >
            <Edit2 size={14} /> Edit Application
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200/80 text-slate-700 hover:bg-slate-300/80 font-bold text-xs transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
