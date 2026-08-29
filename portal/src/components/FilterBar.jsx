import React from 'react';
import { Search, Filter, LayoutGrid, Table, ArrowUpDown, X, RotateCcw } from 'lucide-react';
import { STATUS_OPTIONS } from './StatusBadge';

export default function FilterBar({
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
  totalResults,
}) {
  const hasActiveFilters = search.trim() !== '' || statusFilter !== 'All';

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('All');
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 shadow-xs mb-6 space-y-3">
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        
        {/* Search Bar Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search company, job role, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200/90 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50/70 hover:bg-white focus:bg-white placeholder:text-slate-400"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-md hover:bg-slate-100 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Controls & Toggle View */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Status Dropdown Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50/90 border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700">
            <Filter size={13} className="text-slate-400" />
            <span className="text-slate-500 hidden sm:inline">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer pr-1"
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5 bg-slate-50/90 border border-slate-200/80 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700">
            <ArrowUpDown size={13} className="text-slate-400" />
            <span className="text-slate-500 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer"
            >
              <option value="date">Date</option>
              <option value="company">Company</option>
              <option value="role">Role</option>
              <option value="status">Status</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
              title={`Sort Order: ${sortOrder === 'desc' ? 'Descending' : 'Ascending'}`}
              className="ml-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-lg bg-slate-200/80 text-slate-700 hover:bg-slate-300 transition-colors"
            >
              {sortOrder}
            </button>
          </div>

          {/* Reset Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200/70 transition-colors"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}

          {/* View Mode Toggle (Table / Card) */}
          <div className="flex items-center bg-slate-100/80 p-1 rounded-xl border border-slate-200/80 ml-auto md:ml-0">
            <button
              onClick={() => setViewMode('table')}
              title="Table View"
              className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'table'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Table size={15} />
            </button>
            <button
              onClick={() => setViewMode('cards')}
              title="Card Grid View"
              className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'cards'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <LayoutGrid size={15} />
            </button>
          </div>

        </div>

      </div>

      {/* Results summary line */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
        <span className="font-medium">
          Showing <strong className="text-slate-900 font-bold">{totalResults}</strong> {totalResults === 1 ? 'application' : 'applications'}
        </span>
        {hasActiveFilters && (
          <span className="text-indigo-600 font-semibold truncate max-w-xs">
            Filters: {search ? `"${search}"` : ''} {statusFilter !== 'All' ? `[Status: ${statusFilter}]` : ''}
          </span>
        )}
      </div>
    </div>
  );
}
