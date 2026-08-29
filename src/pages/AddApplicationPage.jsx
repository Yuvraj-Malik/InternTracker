import React from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import ApplicationForm from '../components/ApplicationForm';

export default function AddApplicationPage({ onSubmit, onCancel, editingApp = null }) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      
      {/* Back button */}
      <button
        onClick={onCancel}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-2xs"
      >
        <ArrowLeft size={14} /> Back to Dashboard
      </button>

      {/* Main Form Component */}
      <ApplicationForm
        initialData={editingApp}
        onSubmit={onSubmit}
        onCancel={onCancel}
        isEditing={!!editingApp}
      />

      {/* Tips section */}
      <div className="bg-indigo-50/70 border border-indigo-100/90 rounded-3xl p-6 text-xs text-indigo-950 space-y-3 shadow-2xs">
        <h4 className="font-extrabold text-sm flex items-center gap-2 text-indigo-950 tracking-tight">
          <Sparkles size={16} className="text-indigo-600" />
          Pro-Tips for Managing Internship Pipeline
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-600 pt-1 font-medium">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={15} className="text-indigo-600 shrink-0 mt-0.5" />
            <span>Keep your application portal links updated for 1-click access during HR calls.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={15} className="text-indigo-600 shrink-0 mt-0.5" />
            <span>Jot down Online Assessment (OA) questions & topics right after completing tests.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={15} className="text-indigo-600 shrink-0 mt-0.5" />
            <span>Promote statuses promptly from <strong>Applied</strong> $\rightarrow$ <strong>Interview</strong> $\rightarrow$ <strong>Selected</strong>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <ShieldCheck size={15} className="text-indigo-600 shrink-0 mt-0.5" />
            <span>All updates automatically sync to your PostgreSQL database in real-time.</span>
          </li>
        </ul>
      </div>

    </div>
  );
}
