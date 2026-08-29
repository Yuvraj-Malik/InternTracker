import React, { useState, useEffect } from 'react';
import { Building2, Briefcase, Calendar, MapPin, Link2, FileText, Send, X, AlertCircle, CheckCircle } from 'lucide-react';
import { STATUS_OPTIONS } from './StatusBadge';

export default function ApplicationForm({
  initialData = null,
  onSubmit,
  onCancel,
  isEditing = false,
}) {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    date: new Date().toISOString().split('T')[0],
    location: '',
    link: '',
    status: 'Applied',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        company: initialData.company || '',
        role: initialData.role || '',
        date: initialData.date || new Date().toISOString().split('T')[0],
        location: initialData.location || '',
        link: initialData.link || '',
        status: initialData.status || 'Applied',
        notes: initialData.notes || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }
    if (!formData.role.trim()) {
      newErrors.role = 'Role / Position is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden max-w-2xl mx-auto">
      {/* Form Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-7 text-white flex items-center justify-between relative">
        <div className="relative z-10">
          <h2 className="text-xl font-extrabold tracking-tight">
            {isEditing ? 'Edit Internship Application' : 'Add New Internship Application'}
          </h2>
          <p className="text-slate-300 text-xs mt-1 leading-relaxed">
            {isEditing
              ? 'Update the company details, dates, and status of this application.'
              : 'Enter details below to track your new job or internship opportunity.'}
          </p>
        </div>
        {onCancel && (
          <button
            onClick={onCancel}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors shrink-0"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
        
        {/* Company & Role */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              <Building2 size={14} className="text-indigo-600" />
              Company Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="company"
              placeholder="e.g. Infosys, Google, TCS"
              value={formData.company}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 transition-all ${
                errors.company
                  ? 'border-rose-300 focus:ring-rose-500/20 bg-rose-50/40'
                  : 'border-slate-200 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50/50 hover:bg-white focus:bg-white'
              }`}
            />
            {errors.company && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-semibold">
                <AlertCircle size={12} /> {errors.company}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              <Briefcase size={14} className="text-indigo-600" />
              Job / Internship Role <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="role"
              placeholder="e.g. Web Developer Intern"
              value={formData.role}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 transition-all ${
                errors.role
                  ? 'border-rose-300 focus:ring-rose-500/20 bg-rose-50/40'
                  : 'border-slate-200 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50/50 hover:bg-white focus:bg-white'
              }`}
            />
            {errors.role && (
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 font-semibold">
                <AlertCircle size={12} /> {errors.role}
              </p>
            )}
          </div>
        </div>

        {/* Date, Location, Status */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              <Calendar size={14} className="text-indigo-600" />
              Application Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50/50 hover:bg-white focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              <MapPin size={14} className="text-indigo-600" />
              Location
            </label>
            <input
              type="text"
              name="location"
              placeholder="e.g. Bengaluru, Remote"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50/50 hover:bg-white focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              Initial Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Application Link */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
            <Link2 size={14} className="text-indigo-600" />
            Application Portal Link / URL
          </label>
          <input
            type="url"
            name="link"
            placeholder="https://careers.company.com/job/123"
            value={formData.link}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50/50 hover:bg-white focus:bg-white transition-all"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
            <FileText size={14} className="text-indigo-600" />
            Notes & Comments
          </label>
          <textarea
            name="notes"
            rows="3"
            placeholder="Record interview notes, OA links, technical topics asked, or recruiter contacts..."
            value={formData.notes}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50/50 hover:bg-white focus:bg-white transition-all"
          />
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs shadow-md shadow-indigo-500/25 transition-all active:scale-95"
          >
            <Send size={15} />
            <span>{isEditing ? 'Save Changes' : 'Add Application'}</span>
          </button>
        </div>

      </form>
    </div>
  );
}
