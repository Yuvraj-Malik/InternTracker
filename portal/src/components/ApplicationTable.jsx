import React from 'react';
import { ExternalLink, Edit2, Trash2, Eye, MapPin, FileText, Calendar, Building2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ApplicationTable({
  applications = [],
  onStatusChange,
  onViewDetails,
  onEdit,
  onDelete,
}) {
  if (applications.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/80 p-12 text-center shadow-xs">
        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-100 shadow-2xs">
          <Building2 size={28} />
        </div>
        <h3 className="text-base font-bold text-slate-900 mb-1">No Applications Found</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
          No internship applications match your current filter or search criteria. Try clearing your search or add a new application.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="px-5 py-3.5">Company & Details</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Applied Date</th>
              <th className="px-5 py-3.5">Location</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-slate-50/80 transition-colors group">
                
                {/* Company Name & Link */}
                <td className="px-5 py-4 font-semibold text-slate-900">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 text-white flex items-center justify-center font-extrabold text-xs shadow-2xs shrink-0">
                      {app.company.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">{app.company}</span>
                        {app.link && (
                          <a
                            href={app.link.startsWith('http') ? app.link : `https://${app.link}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-indigo-600 transition-colors p-0.5"
                            title="Open Application Link"
                          >
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                      {app.notes && (
                        <p className="text-[11px] text-slate-400 font-normal truncate max-w-xs mt-0.5">
                          {app.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                {/* Role */}
                <td className="px-5 py-4 font-semibold text-slate-700">
                  {app.role}
                </td>

                {/* Date */}
                <td className="px-5 py-4 text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-slate-400" />
                    <span>{app.date}</span>
                  </div>
                </td>

                {/* Location */}
                <td className="px-5 py-4 text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5 max-w-[160px] truncate">
                    <MapPin size={13} className="text-slate-400 shrink-0" />
                    <span className="truncate">{app.location || 'N/A'}</span>
                  </div>
                </td>

                {/* Status (with inline status change dropdown) */}
                <td className="px-5 py-4">
                  <StatusBadge
                    status={app.status}
                    editable={true}
                    onStatusChange={(newStatus) => onStatusChange(app.id, newStatus)}
                  />
                </td>

                {/* Actions */}
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onViewDetails(app)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      title="View Full Details & Notes"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      onClick={() => onEdit(app)}
                      className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                      title="Edit Application"
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      onClick={() => onDelete(app)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      title="Delete Application"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
