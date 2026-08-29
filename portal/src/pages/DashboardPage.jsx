import React from 'react';
import { Plus, ArrowRight, TrendingUp, Calendar, Briefcase, Award, Eye, MapPin, Sparkles } from 'lucide-react';
import SummaryCards from '../components/SummaryCards';
import StatusBadge from '../components/StatusBadge';

export default function DashboardPage({
  stats,
  applications,
  setActivePage,
  setStatusFilter,
  onStatusChange,
  onViewDetails,
}) {
  const recentApps = applications.slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Welcome Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-6 sm:p-9 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-300 text-xs font-bold backdrop-blur-md mb-4 border border-white/10 shadow-2xs">
            <Sparkles size={13} className="text-indigo-400" />
            Internship Tracker & Pipeline Analytics
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Track Every Internship & Job Application
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed max-w-xl">
            Streamline your application workflow. Monitor your progress from initial submission to technical interviews and final offers.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <button
              onClick={() => setActivePage('add')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all active:scale-95"
            >
              <Plus size={16} /> Add New Application
            </button>
            <button
              onClick={() => setActivePage('applications')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs backdrop-blur-md transition-all border border-white/10"
            >
              View All Applications ({applications.length}) <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 tracking-tight">
              <Briefcase size={18} className="text-indigo-600" />
              Application Overview
            </h2>
            <p className="text-xs text-slate-500">Click any metric card below to filter your application list</p>
          </div>
        </div>
        <SummaryCards
          stats={stats}
          onFilterByStatus={(status) => {
            setStatusFilter(status);
            setActivePage('applications');
          }}
        />
      </div>

      {/* Application Pipeline Progress */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">Application Pipeline Stage</h3>
            <p className="text-xs text-slate-500">Current progress breakdown across all applications</p>
          </div>
          <span className="px-3 py-1 text-xs font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200/80 flex items-center gap-1.5">
            <Award size={13} /> {stats.selected} Offer{stats.selected === 1 ? '' : 's'} Received
          </span>
        </div>
        
        {stats.total > 0 ? (
          <div className="space-y-3">
            <div className="h-3.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-0.5 p-0.5 border border-slate-200/60">
              <div
                style={{ width: `${(stats.applied / stats.total) * 100}%` }}
                className="bg-blue-500 transition-all duration-500 rounded-l-full"
                title={`Applied: ${stats.applied}`}
              />
              <div
                style={{ width: `${(stats.shortlisted / stats.total) * 100}%` }}
                className="bg-amber-500 transition-all duration-500"
                title={`Shortlisted: ${stats.shortlisted}`}
              />
              <div
                style={{ width: `${(stats.interview / stats.total) * 100}%` }}
                className="bg-purple-500 transition-all duration-500"
                title={`Interview: ${stats.interview}`}
              />
              <div
                style={{ width: `${(stats.selected / stats.total) * 100}%` }}
                className="bg-emerald-500 transition-all duration-500"
                title={`Selected: ${stats.selected}`}
              />
              <div
                style={{ width: `${(stats.rejected / stats.total) * 100}%` }}
                className="bg-rose-400 transition-all duration-500 rounded-r-full"
                title={`Rejected: ${stats.rejected}`}
              />
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 pt-1 font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Applied ({stats.applied})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Shortlisted ({stats.shortlisted})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Interview ({stats.interview})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Selected ({stats.selected})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> Rejected ({stats.rejected})
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic">No application data yet to calculate pipeline progress.</p>
        )}
      </div>

      {/* Recent Applications Section */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Recent Applications</h2>
            <p className="text-xs text-slate-500">Latest recorded internships & positions</p>
          </div>
          <button
            onClick={() => setActivePage('applications')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
          >
            View All ({applications.length}) <ArrowRight size={14} />
          </button>
        </div>

        {recentApps.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {recentApps.map((app) => (
              <div
                key={app.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 rounded-2xl px-3 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-slate-900 text-indigo-400 font-extrabold text-xs flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    {app.company.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-indigo-600 transition-colors">{app.company}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                      <span>{app.role}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <MapPin size={11} className="text-slate-400" />
                        {app.location || 'N/A'}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 justify-between sm:justify-end">
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Calendar size={12} className="text-slate-400" /> {app.date}
                  </span>
                  <StatusBadge
                    status={app.status}
                    editable={true}
                    onStatusChange={(newStatus) => onStatusChange(app.id, newStatus)}
                  />
                  <button
                    onClick={() => onViewDetails(app)}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <Eye size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-xs text-slate-500 mb-4 font-medium">You haven't added any internship applications yet.</p>
            <button
              onClick={() => setActivePage('add')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition-all active:scale-95"
            >
              <Plus size={15} /> Add First Application
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
