import React from 'react';
import { Plus, ListFilter, Building2 } from 'lucide-react';
import FilterBar from '../components/FilterBar';
import ApplicationTable from '../components/ApplicationTable';
import ApplicationCard from '../components/ApplicationCard';

export default function ApplicationsPage({
  applications,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  viewMode,
  setViewMode,
  onStatusChange,
  onViewDetails,
  onEdit,
  onDelete,
  setActivePage,
}) {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <ListFilter className="w-6 h-6 text-indigo-600" />
            Applications Tracker
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Search, filter, update statuses, and manage your full internship pipeline.
          </p>
        </div>

        <button
          onClick={() => setActivePage('add')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all active:scale-95 self-start sm:self-auto"
        >
          <Plus size={16} /> Add Application
        </button>
      </div>

      {/* Filter and Search Bar */}
      <FilterBar
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        viewMode={viewMode}
        setViewMode={setViewMode}
        totalResults={applications.length}
      />

      {/* Render View: Table vs Cards */}
      {viewMode === 'table' ? (
        <ApplicationTable
          applications={applications}
          onStatusChange={onStatusChange}
          onViewDetails={onViewDetails}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {applications.map((app) => (
            <ApplicationCard
              key={app.id}
              app={app}
              onStatusChange={onStatusChange}
              onViewDetails={onViewDetails}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
          {applications.length === 0 && (
            <div className="col-span-full bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/80 p-12 text-center shadow-xs">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-100 shadow-2xs">
                <Building2 size={28} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">No Applications Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                No applications match your current search criteria.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
