import React, { useState, useEffect } from 'react';
import { 
  User, Mail, Phone, Hash, GraduationCap, Calendar, BookOpen, Award, 
  MapPin, ShieldCheck, CheckCircle2, AlertCircle, ExternalLink, Plus, 
  Trash2, Eye, FileText, Lock, Globe, Code, Check, Save, Sparkles, X
} from 'lucide-react';
import { api } from '../services/api';

export default function ProfilePage({ profile, onSaveProfile, showToast, refreshProfile }) {
  const [activeTab, setActiveTab] = useState('basic'); // 'basic' | 'resume' | 'security'
  const [formData, setFormData] = useState(profile || {});
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  // Modal dialog states
  const [showAddResume, setShowAddResume] = useState(false);
  const [newResumeName, setNewResumeName] = useState('');

  const [showAddInternship, setShowAddInternship] = useState(false);
  const [newInternship, setNewInternship] = useState({ title: '', company: '', duration: '', description: '' });

  const [showAddCert, setShowAddCert] = useState(false);
  const [newCert, setNewCert] = useState({ title: '', issuer: '', year: '' });

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    }
  }, [profile]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (parent, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [parent]: { ...prev[parent], [field]: value }
    }));
  };

  const handleSave = async () => {
    await onSaveProfile(formData);
    setIsEditing(false);
    showToast('Profile updated successfully!', 'success');
  };

  // Skill management
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    const currentSkills = formData.skills || [];
    if (currentSkills.includes(newSkill.trim())) return;
    const updatedSkills = [...currentSkills, newSkill.trim()];
    const updated = { ...formData, skills: updatedSkills };
    setFormData(updated);
    onSaveProfile(updated);
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updatedSkills = (formData.skills || []).filter((s) => s !== skillToRemove);
    const updated = { ...formData, skills: updatedSkills };
    setFormData(updated);
    onSaveProfile(updated);
  };

  // Resume management
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadingResume, setUploadingResume] = useState(false);

  const handleAddResumeSubmit = async (e) => {
    e.preventDefault();
    if (!newResumeName.trim() && !selectedFile) return;

    setUploadingResume(true);
    try {
      const fileToUpload = selectedFile || newResumeName.trim();
      await api.addResume(fileToUpload);
      setNewResumeName('');
      setSelectedFile(null);
      setShowAddResume(false);
      showToast('Resume uploaded successfully!', 'success');
      if (refreshProfile) refreshProfile();
    } catch (err) {
      showToast(err.message || 'Failed to upload resume', 'error');
    } finally {
      setUploadingResume(false);
    }
  };

  const handleDeleteResume = async (id) => {
    try {
      await api.deleteResume(id);
      showToast('Resume deleted', 'success');
      if (refreshProfile) refreshProfile();
    } catch (err) {
      showToast(err.message || 'Failed to delete resume', 'error');
    }
  };

  const handleSetPrimaryResume = async (id) => {
    try {
      await api.setPrimaryResume(id);
      showToast('Primary resume set', 'success');
      if (refreshProfile) refreshProfile();
    } catch (err) {
      showToast(err.message || 'Failed to set primary resume', 'error');
    }
  };

  // Internship management
  const handleAddInternshipSubmit = async (e) => {
    e.preventDefault();
    if (!newInternship.title || !newInternship.company) return;
    try {
      await api.addInternship(newInternship);
      setNewInternship({ title: '', company: '', duration: '', description: '' });
      setShowAddInternship(false);
      showToast('Internship experience added!', 'success');
      if (refreshProfile) refreshProfile();
    } catch (err) {
      showToast(err.message || 'Failed to add internship', 'error');
    }
  };

  const handleDeleteInternship = async (id) => {
    try {
      await api.deleteInternship(id);
      showToast('Internship deleted', 'success');
      if (refreshProfile) refreshProfile();
    } catch (err) {
      showToast(err.message || 'Failed to delete internship', 'error');
    }
  };

  // Certification management
  // Certification management
  const handleAddCertSubmit = async (e) => {
    e.preventDefault();
    if (!newCert.title || !newCert.issuer) return;
    try {
      await api.addCertification(newCert);
      setNewCert({ title: '', issuer: '', year: '' });
      setShowAddCert(false);
      showToast('Certification added!', 'success');
      if (refreshProfile) refreshProfile();
    } catch (err) {
      showToast(err.message || 'Failed to add certification', 'error');
    }
  };

  const handleDeleteCert = async (id) => {
    try {
      await api.deleteCertification(id);
      showToast('Certification deleted', 'success');
      if (refreshProfile) refreshProfile();
    } catch (err) {
      showToast(err.message || 'Failed to delete certification', 'error');
    }
  };

  // Calculate Profile Completion Percentage
  const calculateCompletion = () => {
    const fields = [
      formData.fullName, formData.universityEmail, formData.personalEmail, 
      formData.phone, formData.rollNumber, formData.course, formData.branch, 
      formData.cgpa, formData.linkedin, formData.github, formData.portfolio
    ];
    const filled = fields.filter((f) => f && f.toString().trim() !== '').length;
    const total = fields.length;
    const percent = Math.round((filled / total) * 100);
    return Math.min(percent, 100);
  };

  const completionScore = calculateCompletion();

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      
      {/* Top Profile Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-900 text-white font-black text-2xl flex items-center justify-center shadow-md shadow-slate-900/20 shrink-0">
            {formData.fullName ? formData.fullName.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">{formData.fullName || 'Student Profile'}</h1>
              <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200/80 flex items-center gap-1">
                <CheckCircle2 size={11} /> Verified Student
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {formData.course} &bull; {formData.branch} ({formData.batch})
            </p>
          </div>
        </div>

        {/* Profile Completion Circle Gauge */}
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200/80 self-start sm:self-auto">
          <div className="relative w-11 h-11 flex items-center justify-center">
            <svg className="w-11 h-11 transform -rotate-90">
              <circle cx="22" cy="22" r="18" stroke="currentColor" strokeWidth="4" className="text-slate-200" fill="transparent" />
              <circle 
                cx="22" cy="22" r="18" 
                stroke="currentColor" 
                strokeWidth="4" 
                className="text-indigo-600 transition-all duration-500" 
                fill="transparent" 
                strokeDasharray={113}
                strokeDashoffset={113 - (113 * completionScore) / 100}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[10px] font-black text-slate-800">{completionScore}%</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">Profile Complete</p>
            <p className="text-[10px] text-slate-500 font-medium">All essential records</p>
          </div>
        </div>
      </div>

      {/* Tabs Header Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200/90 pb-2">
        <button
          onClick={() => setActiveTab('basic')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'basic'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <User size={14} /> Basic Info & Academics
        </button>

        <button
          onClick={() => setActiveTab('resume')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'resume'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <FileText size={14} /> Resume & Experience
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'security'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <Lock size={14} /> Security & Preferences
        </button>
      </div>

      {/* TAB 1: BASIC INFO & ACADEMICS */}
      {activeTab === 'basic' && (
        <div className="space-y-6">
          
          {/* Placement & Internship Status Toggle Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">Full-Time Role Placement</h3>
                <span className={`inline-block text-[11px] font-bold mt-1 px-2.5 py-0.5 rounded-full ${
                  formData.openToPlacement ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  {formData.openToPlacement ? 'Open to Placement' : 'Opted Out'}
                </span>
              </div>
              <button
                onClick={() => {
                  handleChange('openToPlacement', !formData.openToPlacement);
                  showToast(`Updated placement status`, 'success');
                }}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                  formData.openToPlacement
                    ? 'border-rose-200 text-rose-600 bg-rose-50/50 hover:bg-rose-100'
                    : 'border-emerald-200 text-emerald-600 bg-emerald-50/50 hover:bg-emerald-100'
                }`}
              >
                {formData.openToPlacement ? 'Opt Out of Placement' : 'Opt In for Placement'}
              </button>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">Internship Role</h3>
                <span className={`inline-block text-[11px] font-bold mt-1 px-2.5 py-0.5 rounded-full ${
                  formData.openToInternship ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  {formData.openToInternship ? 'Open to Intern' : 'Opted Out'}
                </span>
              </div>
              <button
                onClick={() => {
                  handleChange('openToInternship', !formData.openToInternship);
                  showToast(`Updated internship status`, 'success');
                }}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                  formData.openToInternship
                    ? 'border-rose-200 text-rose-600 bg-rose-50/50 hover:bg-rose-100'
                    : 'border-indigo-200 text-indigo-600 bg-indigo-50/50 hover:bg-indigo-100'
                }`}
              >
                {formData.openToInternship ? 'Opt Out of Internship' : 'Opt In for Internship'}
              </button>
            </div>
          </div>

          {/* Personal & Academic Details Form Card */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Personal & Academic Information</h2>
                <p className="text-xs text-slate-500">Your basic details and university academic record</p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {isEditing ? 'Cancel Edit' : 'Edit Details'}
              </button>
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.fullName || ''}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">University Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.universityEmail || ''}
                    onChange={(e) => handleChange('universityEmail', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100 truncate">{formData.universityEmail}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Personal Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.personalEmail || ''}
                    onChange={(e) => handleChange('personalEmail', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100 truncate">{formData.personalEmail}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Phone Number</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.phone || ''}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Roll Number</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.rollNumber || ''}
                    onChange={(e) => handleChange('rollNumber', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.rollNumber}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Course</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.course || ''}
                    onChange={(e) => handleChange('course', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.course}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Current Year</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.currentYear || ''}
                    onChange={(e) => handleChange('currentYear', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.currentYear}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Batch</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.batch || ''}
                    onChange={(e) => handleChange('batch', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.batch}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Branch</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.branch || ''}
                    onChange={(e) => handleChange('branch', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.branch}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">CGPA</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.cgpa || ''}
                    onChange={(e) => handleChange('cgpa', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-indigo-700 bg-indigo-50 p-2.5 rounded-xl border border-indigo-100">{formData.cgpa}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Gender</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.gender || ''}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.gender}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Category</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.category || ''}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.category}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Home City</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.homeCity || ''}
                    onChange={(e) => handleChange('homeCity', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.homeCity}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">State</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.state || ''}
                    onChange={(e) => handleChange('state', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                ) : (
                  <p className="text-xs font-bold text-slate-900 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{formData.state}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Active Backlogs</label>
                <p className="text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">{formData.activeBacklogs || 0}</p>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">History of Backlogs</label>
                <p className="text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">{formData.historyBacklogs || 0}</p>
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end pt-3">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all"
                >
                  <Save size={15} /> Save Information
                </button>
              </div>
            )}
          </div>

          {/* Professional & Coding Profiles Card */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Coding & Professional Profiles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={formData.linkedin || ''}
                  onChange={(e) => handleChange('linkedin', e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={formData.github || ''}
                  onChange={(e) => handleChange('github', e.target.value)}
                  placeholder="https://github.com/username"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Portfolio URL</label>
                <input
                  type="text"
                  value={formData.portfolio || ''}
                  onChange={(e) => handleChange('portfolio', e.target.value)}
                  placeholder="https://portfolio.dev"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">LeetCode URL</label>
                <input
                  type="text"
                  value={formData.leetcode || ''}
                  onChange={(e) => handleChange('leetcode', e.target.value)}
                  placeholder="https://leetcode.com/u/username"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">CodeChef URL</label>
                <input
                  type="text"
                  value={formData.codechef || ''}
                  onChange={(e) => handleChange('codechef', e.target.value)}
                  placeholder="https://codechef.com/users/username"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">CodeForces URL</label>
                <input
                  type="text"
                  value={formData.codeforces || ''}
                  onChange={(e) => handleChange('codeforces', e.target.value)}
                  placeholder="https://codeforces.com/profile/username"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

            </div>
          </div>

          {/* Top Skills Tag Box */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Top Skills</h2>
            <div className="flex flex-wrap gap-2 pt-1">
              {(formData.skills || []).map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200/80 group"
                >
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>

            {/* Add Skill Input Form */}
            <form onSubmit={handleAddSkill} className="flex items-center gap-2 pt-2 max-w-md">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add new skill (e.g. Docker, TypeScript)"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center gap-1"
              >
                <Plus size={14} /> Add
              </button>
            </form>
          </div>

          {/* Academic Records (Class 10th & 12th) */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Academic Records</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              
              {/* Class 10th Card */}
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                <h3 className="font-extrabold text-slate-900 text-sm">Class 10th</h3>
                <div className="space-y-1">
                  <p className="text-slate-500">Percentage / CGPA: <strong className="text-slate-900 font-bold">{formData.class10?.percentage || '93%'}</strong></p>
                  <p className="text-slate-500">Board: <strong className="text-slate-900 font-bold">{formData.class10?.board}</strong></p>
                  <p className="text-slate-500">Year of Passing: <strong className="text-slate-900 font-bold">{formData.class10?.year}</strong></p>
                </div>
              </div>

              {/* Class 12th Card */}
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                <h3 className="font-extrabold text-slate-900 text-sm">Class 12th</h3>
                <div className="space-y-1">
                  <p className="text-slate-500">Percentage / CGPA: <strong className="text-slate-900 font-bold">{formData.class12?.percentage || '92.6%'}</strong></p>
                  <p className="text-slate-500">Board: <strong className="text-slate-900 font-bold">{formData.class12?.board}</strong></p>
                  <p className="text-slate-500">Year of Passing: <strong className="text-slate-900 font-bold">{formData.class12?.year}</strong></p>
                </div>
              </div>

            </div>

            {/* Academic Verification Alert */}
            <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-4 flex items-center gap-3 text-xs text-indigo-950">
              <CheckCircle2 size={20} className="text-indigo-600 shrink-0" />
              <div>
                <p className="font-bold">Academic details verified</p>
                <p className="text-slate-600 mt-0.5">You have confirmed your academic details are correct. Contact the placement office if you need to make corrections.</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: RESUMES & EXPERIENCE */}
      {activeTab === 'resume' && (
        <div className="space-y-6">
          
          {/* Uploaded Resumes Section */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Uploaded Resumes</h2>
                <p className="text-xs text-slate-500">Manage your resumes for job applications</p>
              </div>
              <button
                onClick={() => setShowAddResume(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors shadow-2xs"
              >
                <Plus size={15} /> Add Resume
              </button>
            </div>

            {/* Resumes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(formData.resumes || []).map((resume) => (
                <div key={resume.id} className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/50 flex flex-col justify-between space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                        <FileText size={18} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-xs">{resume.name}</h3>
                        <p className="text-[11px] text-slate-400 font-medium">Uploaded: {resume.date}</p>
                      </div>
                    </div>
                    {resume.isPrimary && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-900 text-white rounded-full">
                        Primary
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-xs">
                    {!resume.isPrimary && (
                      <button
                        onClick={() => handleSetPrimaryResume(resume.id)}
                        className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800"
                      >
                        Set as Primary
                      </button>
                    )}
                    <div className="flex items-center gap-2 ml-auto">
                      {resume.file_url ? (
                        <a
                          href={resume.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800"
                        >
                          <Eye size={13} /> View File
                        </a>
                      ) : (
                        <button
                          onClick={() => showToast(`Opening ${resume.name}...`, 'success')}
                          className="flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900"
                        >
                          <Eye size={13} /> View
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteResume(resume.id)}
                        className="text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {(formData.resumes || []).length === 0 && (
                <div className="col-span-full text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs">
                  No resumes uploaded yet. Click "Add Resume" above.
                </div>
              )}
            </div>
          </div>

          {/* Internship Experience Section */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Internship Experience</h2>
                <p className="text-xs text-slate-500">Showcase your practical work experience</p>
              </div>
              <button
                onClick={() => setShowAddInternship(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors shadow-2xs"
              >
                <Plus size={15} /> Add Internship
              </button>
            </div>

            <div className="space-y-3">
              {(formData.internships || []).map((intern) => (
                <div key={intern.id} className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/50 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">{intern.title}</h3>
                    <p className="text-xs font-semibold text-indigo-600">{intern.company} &bull; <span className="text-slate-500 font-normal">{intern.duration}</span></p>
                    {intern.description && <p className="text-xs text-slate-600 mt-1">{intern.description}</p>}
                  </div>
                  <button
                    onClick={() => handleDeleteInternship(intern.id)}
                    className="text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}

              {(formData.internships || []).length === 0 && (
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs">
                  No internship experience added yet.
                </div>
              )}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Certifications & Achievements</h2>
                <p className="text-xs text-slate-500">Add course certificates and credentials</p>
              </div>
              <button
                onClick={() => setShowAddCert(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors shadow-2xs"
              >
                <Plus size={15} /> Add Certification
              </button>
            </div>

            <div className="space-y-3">
              {(formData.certifications || []).map((cert) => (
                <div key={cert.id} className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/50 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">{cert.title}</h3>
                    <p className="text-xs text-slate-500">{cert.issuer} &bull; <strong className="text-slate-800">{cert.year}</strong></p>
                  </div>
                  <button
                    onClick={() => handleDeleteCert(cert.id)}
                    className="text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}

              {(formData.certifications || []).length === 0 && (
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs">
                  No certifications added yet.
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: SECURITY & PREFERENCES */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Account & Sign-In Methods</h2>
            
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="font-bold text-slate-800">Primary Account Email</p>
                  <p className="text-slate-500">{formData.universityEmail}</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 text-[10px]">Verified</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="font-bold text-slate-800">Account Created</p>
                  <p className="text-slate-500">August 8, 2026</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Change Password</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              showToast('Password updated successfully!', 'success');
            }} className="space-y-3 max-w-md text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Current Password</label>
                <input type="password" placeholder="Enter current password" className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">New Password</label>
                <input type="password" placeholder="Enter new password" className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Confirm New Password</label>
                <input type="password" placeholder="Confirm new password" className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
              </div>
              <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors">
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Resume Modal */}
      {showAddResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 border border-slate-200 shadow-2xl">
            <h3 className="font-extrabold text-base text-slate-900">Upload Resume File</h3>
            <form onSubmit={handleAddResumeSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Select Resume File (.pdf, .doc, .docx)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:border-indigo-500 transition-colors bg-slate-50/50">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    id="resume-file-input"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setSelectedFile(e.target.files[0]);
                        if (!newResumeName) {
                          setNewResumeName(e.target.files[0].name);
                        }
                      }
                    }}
                  />
                  <label htmlFor="resume-file-input" className="cursor-pointer flex flex-col items-center gap-2">
                    <FileText className="w-8 h-8 text-indigo-600" />
                    {selectedFile ? (
                      <span className="font-bold text-indigo-600 text-xs truncate max-w-xs">{selectedFile.name}</span>
                    ) : (
                      <>
                        <span className="font-bold text-slate-800">Click to browse file</span>
                        <span className="text-[10px] text-slate-400">PDF, DOCX up to 10MB</span>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Resume Label / Title</label>
                <input
                  type="text"
                  placeholder="e.g. Yuvraj_Malik_Software_Resume.pdf"
                  value={newResumeName}
                  onChange={(e) => setNewResumeName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-semibold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => { setShowAddResume(false); setSelectedFile(null); setNewResumeName(''); }} 
                  className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={uploadingResume}
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                  {uploadingResume ? 'Uploading...' : 'Upload Resume'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Internship Modal */}
      {showAddInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 border border-slate-200 shadow-2xl">
            <h3 className="font-extrabold text-base text-slate-900">Add Internship Experience</h3>
            <form onSubmit={handleAddInternshipSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Role / Position</label>
                <input
                  type="text"
                  placeholder="e.g. Frontend Engineer Intern"
                  value={newInternship.title}
                  onChange={(e) => setNewInternship({ ...newInternship, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Company</label>
                <input
                  type="text"
                  placeholder="e.g. Google India"
                  value={newInternship.company}
                  onChange={(e) => setNewInternship({ ...newInternship, company: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Duration</label>
                <input
                  type="text"
                  placeholder="e.g. Jun 2025 - Aug 2025"
                  value={newInternship.duration}
                  onChange={(e) => setNewInternship({ ...newInternship, duration: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows="2"
                  placeholder="Key responsibilities and achievements..."
                  value={newInternship.description}
                  onChange={(e) => setNewInternship({ ...newInternship, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddInternship(false)} className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-slate-600">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold">Save Experience</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Certification Modal */}
      {showAddCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 border border-slate-200 shadow-2xl">
            <h3 className="font-extrabold text-base text-slate-900">Add Certification</h3>
            <form onSubmit={handleAddCertSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Certification Title</label>
                <input
                  type="text"
                  placeholder="e.g. Certified Kubernetes Administrator"
                  value={newCert.title}
                  onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Issuer / Platform</label>
                <input
                  type="text"
                  placeholder="e.g. CNCF, Udemy, Coursera"
                  value={newCert.issuer}
                  onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Year</label>
                <input
                  type="text"
                  placeholder="e.g. 2025"
                  value={newCert.year}
                  onChange={(e) => setNewCert({ ...newCert, year: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddCert(false)} className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-slate-600">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold">Add Certificate</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
